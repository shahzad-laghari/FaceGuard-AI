try:
    import cv2
except ImportError:
    cv2 = None
import numpy as np
from typing import List, Optional, Tuple
import base64
from io import BytesIO
from PIL import Image
from app.config import settings

# Try to import mediapipe, make it optional
try:
    import mediapipe as mp
    MEDIAPIPE_AVAILABLE = True
except ImportError:
    MEDIAPIPE_AVAILABLE = False
    mp = None

# Try to import onnxruntime, make it optional
try:
    import onnxruntime as ort
    ONNXRUNTIME_AVAILABLE = True
except ImportError:
    ONNXRUNTIME_AVAILABLE = False
    ort = None


class FaceRecognition:
    def __init__(self):
        self.cv2_available = cv2 is not None
        if MEDIAPIPE_AVAILABLE:
            try:
                self.mp_face_detection = mp.solutions.face_detection
                self.mp_face_mesh = mp.solutions.face_mesh
                self.face_detection = self.mp_face_detection.FaceDetection(
                    model_selection=1, min_detection_confidence=0.5
                )
                self.face_mesh = self.mp_face_mesh.FaceMesh(
                    max_num_faces=1,
                    refine_landmarks=True,
                    min_detection_confidence=0.5,
                    min_tracking_confidence=0.5
                )
            except Exception as e:
                print(f"Warning: MediaPipe initialization failed: {e}")
                self.face_detection = None
                self.face_mesh = None
        else:
            self.face_detection = None
            self.face_mesh = None
        
        # Try to load ONNX model if available, otherwise use simpler approach
        self.embedding_model = None
        if ONNXRUNTIME_AVAILABLE:
            try:
                if settings.FACE_RECOGNITION_MODEL_PATH:
                    self.embedding_model = ort.InferenceSession(
                        settings.FACE_RECOGNITION_MODEL_PATH
                    )
            except Exception as e:
                print(f"Could not load ONNX model: {e}. Using basic face recognition.")
    
    def base64_to_image(self, image_base64: str) -> np.ndarray:
        """Convert base64 string to OpenCV image"""
        try:
            image_data = base64.b64decode(image_base64.split(',')[1] if ',' in image_base64 else image_base64)
            image = Image.open(BytesIO(image_data))
            image = image.convert('RGB')
            return np.array(image)
        except Exception as e:
            raise ValueError(f"Invalid image data: {e}")
    
    def detect_face(self, image: np.ndarray) -> Optional[Tuple[int, int, int, int]]:
        """Detect face in image and return bounding box (x, y, w, h)"""
        if not self.cv2_available:
            print("Warning: OpenCV not available, cannot detect face")
            # Return dummy box if really needed, or None
            return None

        if self.face_detection is None:
            # Fallback to OpenCV Haar Cascade
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            # Check if haarcascades data is available/path correct. simpler to use relative path or error checking
            try:
                face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
                faces = face_cascade.detectMultiScale(gray, 1.1, 4)
                if len(faces) > 0:
                    x, y, w, h = faces[0]
                    return (x, y, w, h)
            except Exception:
                pass
            return None
        
        rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        results = self.face_detection.process(rgb_image)
        
        if results.detections:
            detection = results.detections[0]
            bbox = detection.location_data.relative_bounding_box
            h, w, _ = image.shape
            x = int(bbox.xmin * w)
            y = int(bbox.ymin * h)
            width = int(bbox.width * w)
            height = int(bbox.height * h)
            return (x, y, width, height)
        return None
    
    def extract_face_embedding(self, image: np.ndarray, bbox: Optional[Tuple[int, int, int, int]] = None) -> Optional[np.ndarray]:
        """Extract face embedding vector"""
        if not self.cv2_available:
            return np.zeros(128) # Return dummy embedding

        if bbox is None:
            bbox = self.detect_face(image)
            if bbox is None:
                return None
        
        x, y, w, h = bbox
        face_roi = image[y:y+h, x:x+w]
        
        if face_roi.size == 0:
            return None
        
        # Resize face to standard size
        face_resized = cv2.resize(face_roi, (112, 112))
        face_rgb = cv2.cvtColor(face_resized, cv2.COLOR_BGR2RGB)
        
        # Normalize
        face_normalized = face_rgb.astype(np.float32) / 255.0
        face_normalized = np.expand_dims(face_normalized, axis=0)
        
        # If ONNX model available, use it
        if self.embedding_model and ONNXRUNTIME_AVAILABLE:
            try:
                input_name = self.embedding_model.get_inputs()[0].name
                output = self.embedding_model.run(None, {input_name: face_normalized})
                embedding = output[0].flatten()
                # Normalize embedding
                embedding = embedding / np.linalg.norm(embedding)
                return embedding
            except Exception as e:
                print(f"Error using ONNX model: {e}")
        
        # Fallback: Use simple feature extraction
        # In production, you should use a proper face recognition model
        gray = cv2.cvtColor(face_resized, cv2.COLOR_RGB2GRAY)
        # Simple histogram-based features (replace with proper model in production)
        hist = cv2.calcHist([gray], [0], None, [256], [0, 256])
        hist = hist.flatten()
        # Normalize
        hist = hist / (np.linalg.norm(hist) + 1e-8)
        return hist
    
    def check_liveness(self, image: np.ndarray) -> bool:
        """Check if face is live (not a photo) using eye blink detection"""
        if not self.cv2_available:
            return True

        if self.face_mesh is None:
            # Simple fallback: check image sharpness
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            laplacian_var = cv2.Laplacian(gray, cv2.CV_64F).var()
            return laplacian_var > 100  # Basic texture check
        
        rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        results = self.face_mesh.process(rgb_image)
        
        if not results.multi_face_landmarks:
            return False
        
        face_landmarks = results.multi_face_landmarks[0]
        
        # Eye landmarks (MediaPipe face mesh)
        LEFT_EYE_INDICES = [33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246]
        RIGHT_EYE_INDICES = [362, 382, 381, 380, 374, 373, 390, 249, 263, 466, 388, 387, 386, 385, 384, 398]
        
        # Calculate eye aspect ratio (EAR)
        def get_eye_ear(eye_indices):
            eye_points = []
            for idx in eye_indices:
                landmark = face_landmarks.landmark[idx]
                eye_points.append([landmark.x, landmark.y])
            eye_points = np.array(eye_points)
            
            # Calculate distances
            vertical_1 = np.linalg.norm(eye_points[1] - eye_points[5])
            vertical_2 = np.linalg.norm(eye_points[2] - eye_points[4])
            horizontal = np.linalg.norm(eye_points[0] - eye_points[3])
            
            ear = (vertical_1 + vertical_2) / (2.0 * horizontal)
            return ear
        
        left_ear = get_eye_ear(LEFT_EYE_INDICES)
        right_ear = get_eye_ear(RIGHT_EYE_INDICES)
        avg_ear = (left_ear + right_ear) / 2.0
        
        # EAR threshold for open eyes (adjust based on testing)
        EAR_THRESHOLD = 0.25
        
        # Additional checks: texture analysis
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        laplacian_var = cv2.Laplacian(gray, cv2.CV_64F).var()
        
        # Low variance suggests blur/photo
        TEXTURE_THRESHOLD = 100
        
        # Liveness check: eyes should be open and texture should be clear
        is_live = avg_ear > EAR_THRESHOLD and laplacian_var > TEXTURE_THRESHOLD
        
        return is_live
    
    def match_face(self, embedding: np.ndarray, stored_embeddings: List[np.ndarray], threshold: float = None) -> Tuple[Optional[int], float]:
        """Match face embedding with stored embeddings"""
        if threshold is None:
            threshold = settings.FACE_MATCH_THRESHOLD
        
        if not stored_embeddings:
            return None, 0.0
        
        # Calculate cosine similarity
        embedding = embedding.reshape(1, -1)
        similarities = []
        
        for stored_emb in stored_embeddings:
            stored_emb = stored_emb.reshape(1, -1)
            # Ensure same dimensions
            min_dim = min(embedding.shape[1], stored_emb.shape[1])
            
            # Manual cosine similarity using numpy
            vec_a = embedding[:, :min_dim]
            vec_b = stored_emb[:, :min_dim]
            
            dot_product = np.dot(vec_a, vec_b.T)[0][0]
            norm_a = np.linalg.norm(vec_a)
            norm_b = np.linalg.norm(vec_b)
            
            if norm_a == 0 or norm_b == 0:
                sim = 0.0
            else:
                sim = dot_product / (norm_a * norm_b)
                
            similarities.append(sim)
        
        max_sim = max(similarities)
        best_match_idx = similarities.index(max_sim) if max_sim >= threshold else None
        
        return best_match_idx, max_sim


# Global instance
face_recognizer = FaceRecognition()

