function initCamera(){
  let video;
  video=document.getElementById("video");
  //request camera
navigator.mediaDevices.getUserMedia({video:true})
  .then(function(stream){
    video.srcObject=stream;
  })
  .catch(funtion(error){
    console.log("Camera error");
});
}

int main(){
initCamera();
return 0;
}
