async function encryptFile() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a file");
        return;
    }

    const password = sessionStorage.getItem("secret");
    const key = await getKey(password);

    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await file.arrayBuffer();

    const encryptedData = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv: iv },
        key,
        data
    );

    const encryptedBlob = new Blob([iv, new Uint8Array(encryptedData)]);
    downloadFile(encryptedBlob, file.name + ".enc");
}
