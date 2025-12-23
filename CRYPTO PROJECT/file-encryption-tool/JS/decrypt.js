async function decryptFile() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select an encrypted file");
        return;
    }

    const password = sessionStorage.getItem("secret");
    const key = await getKey(password);

    const fileBuffer = await file.arrayBuffer();
    const iv = fileBuffer.slice(0, 12);
    const encryptedData = fileBuffer.slice(12);

    const decryptedData = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: iv },
        key,
        encryptedData
    );

    const decryptedBlob = new Blob([decryptedData]);
    downloadFile(decryptedBlob, file.name.replace(".enc", ""));
}
