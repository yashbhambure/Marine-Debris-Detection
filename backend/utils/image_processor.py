import cv2
import numpy as np

def process_image(filepath, target_size=(640, 640)):
    """
    Advanced Underwater Image Preprocessing Pipeline:
    1. Load & Color Space Conversion
    2. Underwater Color Restoration (Dehazing & White Balance)
    3. CLAHE (Contrast Limited Adaptive Histogram Equalization)
    4. Edge-Preserving Noise Reduction (Bilateral Filter)
    5. Sharpening (Unsharp Masking)
    6. Resize & Normalization
    """
    img = cv2.imread(filepath)
    if img is None:
        raise ValueError("Could not read the image file.")
        
    # Convert BGR to RGB
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    
    # --- 1. Underwater Color Correction (Improved White Balance) ---
    result = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2LAB)
    avg_a = np.average(result[:, :, 1])
    avg_b = np.average(result[:, :, 2])
    # Boost colors slightly more for debris visibility
    result[:, :, 1] = result[:, :, 1] - ((avg_a - 128) * (result[:, :, 0] / 255.0) * 1.3)
    result[:, :, 2] = result[:, :, 2] - ((avg_b - 128) * (result[:, :, 0] / 255.0) * 1.3)
    img_balanced = cv2.cvtColor(result, cv2.COLOR_LAB2RGB)

    # --- 2. Local Contrast Boosting (Advanced CLAHE) ---
    lab = cv2.cvtColor(img_balanced, cv2.COLOR_RGB2LAB)
    l, a, b = cv2.split(lab)
    # Higher clip limit for more aggressive contrast
    clahe = cv2.createCLAHE(clipLimit=4.0, tileGridSize=(8, 8))
    cl = clahe.apply(l)
    img_clahe = cv2.merge((cl, a, b))
    img_clahe = cv2.cvtColor(img_clahe, cv2.COLOR_LAB2RGB)
    
    # --- 3. Noise Reduction (Edge-Preserving) ---
    img_denoised = cv2.bilateralFilter(img_clahe, 11, 85, 85)
    
    # --- 4. High-Frequency Sharpening ---
    # Stronger sharpening kernel
    kernel = np.array([[-1,-1,-1], [-1,9,-1], [-1,-1,-1]])
    img_sharpened = cv2.filter2D(img_denoised, -1, kernel)
    
    # Blend with original for realism but high visibility
    img_final_processed = cv2.addWeighted(img_denoised, 0.4, img_sharpened, 0.6, 0)
    
    # --- 5. Final Adjustments ---
    img_resized = cv2.resize(img_final_processed, target_size)
    return img_resized.astype('uint8')
