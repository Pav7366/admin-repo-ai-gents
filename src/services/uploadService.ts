const LAMBDA_URL = import.meta.env.VITE_LAMBDA_UPLOAD_URL as string;

interface PresignedResponse {
    uploadUrl: string;
    key: string;
}

/**
 * Request a pre-signed S3 upload URL from the Lambda backend.
 */
export async function getPresignedUrl(
    fileName: string,
    fileType: string,
    claimId: string
): Promise<PresignedResponse> {
    console.log("─── getPresignedUrl START ───");
    console.log("Lambda URL:", LAMBDA_URL);
    console.log("Payload:", { fileName, fileType, claimId });

    let response: Response;
    try {
        response = await fetch(LAMBDA_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fileName, fileType, claimId }),
        });
    } catch (networkError) {
        console.error("❌ Network error (fetch failed entirely):", networkError);
        throw new Error(`Network error: ${networkError}`);
    }

    console.log("Response status:", response.status);
    console.log("Response headers:", Object.fromEntries(response.headers.entries()));

    const rawText = await response.text();
    console.log("Response body (raw):", rawText);

    if (!response.ok) {
        throw new Error(`Failed to get upload URL (${response.status}): ${rawText}`);
    }

    const data = JSON.parse(rawText);
    console.log("✅ Parsed response:", data);
    console.log("─── getPresignedUrl END ───");

    return {
        uploadUrl: data.uploadUrl,
        key: data.key,
    };
}

/**
 * Upload the raw file to S3 using the pre-signed PUT URL.
 */
export async function uploadFileToS3(
    file: File,
    presignedUrl: string
): Promise<void> {
    console.log("─── uploadFileToS3 START ───");
    console.log("File:", file.name, file.type, `${(file.size / 1024).toFixed(1)} KB`);
    console.log("Presigned URL:", presignedUrl);

    let response: Response;
    try {
        response = await fetch(presignedUrl, {
            method: "PUT",
            headers: { "Content-Type": file.type },
            body: file,
        });
    } catch (networkError) {
        console.error("❌ S3 upload network error:", networkError);
        throw new Error(`S3 upload network error: ${networkError}`);
    }

    console.log("S3 Response status:", response.status);

    if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ S3 upload failed:", errorText);
        throw new Error(`S3 upload failed (${response.status}): ${errorText}`);
    }

    console.log("✅ File uploaded successfully!");
    console.log("─── uploadFileToS3 END ───");
}
