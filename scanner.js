const video = document.getElementById('video');

startCamera();

async function startCamera(){

    try{

        const stream =
            await navigator.mediaDevices.getUserMedia({
                video:{
                    facingMode:'environment'
                }
            });

        video.srcObject = stream;

    }catch(err){

        document.getElementById('status')
            .textContent =
            err.name + ' : ' + err.message;

    }

}
