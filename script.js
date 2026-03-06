function encryptText() {
    let text = document.getElementById("encryptInput").value;
    let encrypted = btoa(text);
    document.getElementById("encryptOutput").value = encrypted;
}

function decryptText() {
    let encrypted = document.getElementById("decryptInput").value;

    try {
        let decrypted = atob(encrypted);
        document.getElementById("decryptOutput").value = decrypted;
    } catch (e) {
        alert("Invalid encrypted text!");
    }
}
