function initializeBarcodeReader() {
    Quagga.init({
        inputStream: {
            name: "Live",
            type: "LiveStream",
            target: document.querySelector('#webcam'),
            constraints: {
                facingMode: "environment"
            }
        },
        decoder: {
            readers: ["upc_reader"]
        }
    }, function(err) {
        if (err) {
            console.error("Error initializing Quagga: ", err);
            return;
        }
        Quagga.start();

        Quagga.onDetected(handleBarcodeDetection);
    });
}


function handleBarcodeDetection(result) {
    const barcode = result.codeResult.code;
    console.log("Barcode detected: " + barcode);
    // Populate the barcode value in the input field
 
    document.getElementById("barcode").value = barcode;
    

    fetchAPI();
}