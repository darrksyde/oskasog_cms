import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CustomFile } from 'src/app/models/custom-file';

@Component({
  selector: 'app-uploader',
  templateUrl: './uploader.component.html',
  styleUrls: ['./uploader.component.css']
})
export class UploaderComponent implements OnInit {
  @Input() showUploader: boolean = false;
  @Input() uploadTitle: string;
  @Input() uploadType: string;
  @Input() showThumbnailSelector = false;

  @Output() messageEvent = new EventEmitter<CustomFile>();
  @Output() closeUploaderEvent = new EventEmitter<boolean>();
  @Output() thumbnailImage = new EventEmitter<any>();


  //determine the type of file and where its going to be
  //@Input()


  form: FormGroup;
  error: boolean = false;
  success: boolean = false;
  errorMessage: string;
  successMessage: string;

  selectedFile: string;
  isValidFile: boolean = false;
  isUploadInProgress: boolean = false;
  percentageCompletion: number;
  isUploadComplete: boolean = false;

  lastUploadedItem: CustomFile = { file: null, url: null };

  acceptedFormats = [];
  sizeLimitations: number = 0;
  fileExtension: string = "";

  fileObject: any;
  uploadPath: string;

  uTask: any;
  file: any;

  videoElement: HTMLVideoElement;
  canvasElement: HTMLCanvasElement;
  videoDuration: number = 0;


  constructor(private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.form = this.formBuilder.group({
      fileupload: ['']
    });
  }

  onFileChange(event) {
    if (event.target.files.length > 0) {
      this.file = event.target.files[0];
      this.fileObject = event.target.files[0];
      this.form.get('fileupload').setValue(this.file);
      this.selectedFile = this.file.name;
      this.checkIsValidFile();
    }
  }

  onSubmit() {
    /*     const formData = new FormData();
        formData.append('file_type', this.uploadType);
        formData.append('fileupload', this.form.get('fileupload').value);*/
    this.error = this.success = false;
    this.errorMessage = this.successMessage = null;

    const randomId = Math.random().toString().substring(2);
    //let ref = this.fireStorage.storage.ref(randomId);
    let rootRef = null; //this.fireStorage.storage.ref();
    let path: string = "";

    //check the type of file to determine against the selected value
    let filename = this.uploadPath + "/" + randomId + "." + this.fileExtension;
    let upload_file = rootRef.child(filename);
    this.uTask = upload_file.put(this.fileObject);
    this.isUploadInProgress = true;

    this.uTask.on('state_changed', (snapshot) => {
      this.percentageCompletion = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
      /*switch (snapshot.state) {
        case firebase.storage.TaskState.PAUSED:
        case firebase.storage.TaskState.PAUSED: // or 'paused'
        firebase.storage.TaskState.PAUSED
          console.log('Upload is paused');
          break;
        case firebase.storage.TaskState.RUNNING: // or 'running'
          console.log('Upload is running');
          break;
      }*/

    },
      (err) => {
        //log any error here
        this.error = true;
        this.errorMessage = "Error Occured - " + err.message;
        this.isUploadInProgress = false;
      },
      () => {

        this.uTask.snapshot.ref.getDownloadURL().then((dUrl) => {
          //return the download url for this item!
          this.lastUploadedItem.file = filename;
          this.lastUploadedItem.url = dUrl;
          this.isUploadInProgress = false;
          this.success = true;
          this.successMessage = "Upload successfully completed!";
          this.isUploadComplete = true;
          this.isValidFile = false;
          this.sendUploadUrl();
          if(this.showThumbnailSelector) {
            if(this.canvasElement != null) {
              this.sendUploadThumbnail();
            }
          }
          this.form.reset();
        })
      })

    //let tsk = ref.put(this.fileObject);
    this.isUploadInProgress = true;


    //let ref = this.fireStorage.e
  }

  getNextClip() {
    //get the duration
    if(this.videoDuration !== 0) {
      if(this.videoElement.currentTime < this.videoDuration) {
        this.videoElement.currentTime++;
      }
      else {
        if(isNaN(this.videoDuration)) {
          this.videoDuration = this.videoElement.duration;
          this.videoElement.currentTime++;
        }
        else {
          alert(this.videoDuration);
        }
      }
    }
  }

  getPreviousClip() {
    if(this.videoDuration !== 0) {
      if(this.videoElement.currentTime > 0) {
        this.videoElement.currentTime--;
      }
    }
  }

  closeUploader() {
    if (!this.isUploadInProgress) {
      this.showUploader = false;
      this.isUploadComplete = false;
      this.showThumbnailSelector = false;
      this.reset();
      this.closeUploaderNotifier();
    }
    else {
      alert("Upload in progress cannot close uploader now!");
    }

  }

  cancelUpload() {
    if(!this.isUploadInProgress) {
      this.closeUploader();
    }
    else {
      if (confirm("Are you sure you want to cancel this upload?")) {
        //initiate cancel upload
        if (this.uTask.cancel()) {
          this.isUploadInProgress = false;
        }
        this.closeUploader();
      }
    }
  }

  reset() {
    this.error = this.success = this.isValidFile = false;
    this.selectedFile = null;
    this.form.reset();
  }

  checkIsValidFile() {
    let path = "";

    switch (this.uploadType) {
      case 'profile_image':
        path = "images/profile/";
        this.acceptedFormats = ['jpg', 'png', 'jpeg'];
        this.sizeLimitations = 1; //means 1MB
        break;

      case 'bg_image':
        path = "images/page_bg";
        this.acceptedFormats = ['jpg', 'png', 'jpeg'];
        this.sizeLimitations = 3; //for 3MB
        break;

      case 'page_logo':
        path = "images/page_logo";
        this.acceptedFormats = ['jpg', 'png', 'jpeg'];
        this.sizeLimitations = 2; //for 2MB
        break;

      case 'course_upload_video':
        path = "videos/courses";
        this.acceptedFormats = ['mp4', 'avi', 'mov'];
        this.sizeLimitations = 300; //for 200MB
        break;

      case 'course_upload_audio':
        path = "audio";
        this.acceptedFormats = ['mp3'];
        this.sizeLimitations = 20;
        break;

      case 'course_upload_resource':
        path = "course_resources"
        this.acceptedFormats = ['doc', 'pdf', 'xls', 'xlsx', 'docx', 'ppt', 'pptx'];
        this.sizeLimitations = 5;
        break;

      case 'intro_general':
        path = "videos/intro";
        this.acceptedFormats = ['mp4', 'avi', 'mov'];
        this.sizeLimitations = 50;
        break;

      case 'course_thumbnail':
        path = "images/display_picture";
        this.acceptedFormats = ['jpg', 'png', 'jpeg'];
        this.sizeLimitations = 5;
        break;

      case 'intro_course':
        path = "videos/course_intro";
        this.acceptedFormats = ['mp4', 'avi', 'mov'];
        this.sizeLimitations = 20;
        break;

        case 'display_picture':
          path = "images/display_picture";
          this.acceptedFormats = ['jpg', 'png', 'jpeg'];
          this.sizeLimitations = 5;
          break;

      default:
        this.isValidFile = false;
        this.error = true;
        this.errorMessage = "Unable to Read the file you provided, please check and try again";
    }

    const filename = this.selectedFile.toLowerCase();
    if ((filename !== '') && (filename !== 'undefined')) {
      this.fileExtension = filename.split('.').pop().toLowerCase();
      let isFound = false;
      for (let i = 0; i < this.acceptedFormats.length; i++) {
        if (this.acceptedFormats[i] === this.fileExtension) {
          isFound = true;
          break;
        }
      }

      //check the file size
      const fsize = this.fileObject.size;
      const kbsize = Math.round(fsize / 1048576);

      if (!isFound) {
        this.errorMessage = 'Selected File is not supported, supported formats are: ' + this.acceptedFormats.join(', ');
        this.error = true;
      } else if (kbsize > this.sizeLimitations) {
        this.errorMessage = 'File size cannot be more than ' + this.sizeLimitations + 'MB';
        this.error = true;
      } else {
        this.isValidFile = true;
        this.error = false;
        this.uploadPath = path;

        if(this.uploadType === 'intro_course') {
          this.showThumbnailSelector = true;
          const videosource = document.getElementById('video-source');

          const videoElment = document.getElementById('video-element') as HTMLVideoElement;
          const canvasElment = document.getElementById('canvas-element') as HTMLCanvasElement;

          let wdth = 0;
          let hgt = 0;

          videosource.setAttribute('src', URL.createObjectURL(this.file));
          videoElment.load();
          this.videoElement = videoElment;
          //if(this.videoElement.duration != 0)
          this.videoDuration = this.videoElement.duration;
          this.canvasElement = canvasElment;

          //videoElment.du

          videoElment.addEventListener('loadedmetadata', () => {
            wdth = Math.round((videoElment.videoWidth / 100) * 50);
            hgt = Math.round((videoElment.videoHeight / 100) * 50);
            canvasElment.width = wdth;
            canvasElment.height = hgt;
          });

          videoElment.currentTime = 1;

          videoElment.addEventListener('timeupdate', () => {
            // tslint:disable-next-line: variable-name
            const cv_ctx = canvasElment.getContext('2d');
            //canvasElment.toBlob()
            cv_ctx.drawImage(videoElment, 0, 0, videoElment.videoWidth, videoElment.videoHeight, 0, 0, wdth, hgt);
          });
        }
      }

    } else {
      this.errorMessage = 'Invalid File has been selected!';
      this.error = true;
    }
  }

  sendUploadUrl() {
    this.messageEvent.emit(this.lastUploadedItem);
  }

  closeUploaderNotifier() {
    this.closeUploaderEvent.emit(this.showUploader);
  }

  sendUploadThumbnail() {
    this.thumbnailImage.emit(this.canvasElement.toDataURL());
    this.showThumbnailSelector = false;
  }

}
