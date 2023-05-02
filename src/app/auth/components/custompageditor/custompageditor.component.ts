import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';
import { ModaldialogService } from 'src/app/modules/customdialog/modaldialog.service';
import { pageSettings } from 'src/app/models/page-settings';
import { Course } from 'src/app/models/course';
import { AppserviceService } from 'src/app/services/appservice.service';

export interface CustomFile {
  file: string;
  url: string;
}

export class cFile {
  file: string;
  url: string;
  constructor() {}
}

@Component({
  selector: 'app-custompageditor',
  templateUrl: './custompageditor.component.html',
  styleUrls: ['./custompageditor.component.css']
})
export class CustompageditorComponent implements OnInit {
  tp: pageSettings
  isUploaderShowing: boolean = false;
  uploadType: string;
  uploadTitle: string;
  uploadURL: CustomFile;
  page_data_id: string;
  isOperationInProgress: boolean = false;

  trainer = {
    id: null,
    name: null,
    about: null,
    position: null,
    role: 'Trainer',
    displayPhoto: {file: null, url: null},
    pagePhoto: {file: null, url: null},
    category: null,
    subcategories: null,
    languages: null,
    school: null,
    monthly_sub: 0,
    yearly_sub: 0
  }

  currentCourse: Course = new Course();
  course_video_source = [];

  courses: any = [];
  courses_ids = [];

  videoSources = [];



  pending_update = { page: false, profile: false };


  constructor(private routes: ActivatedRoute, private pService: AppserviceService, private router: Router, private mService: ModaldialogService) {
  }

  ngOnInit() {

    //get the data from the activateroute
    const respData: any = this.routes.snapshot.data;
    //console.log(respData);
    if(respData.uData.trainerPage){
      this.tp = respData.uData.trainerPage.data;
      this.page_data_id = respData.uData.trainerPage.id;
    }

    console.log(this.tp.bg_image);

    if (this.tp.intro_video.url != null) {
      this.videoSources.push({ src: this.tp.intro_video.url });
    }


    //if (this.tp.bg_image.url != null) {
      //get direct access to the elemet
      //let elem = document.getElementById('hero');
      //elem.style.background = 'url("'+this.tp.bg_image.url+'")';
      //elem.style.backgroundSize = 'cover';
    //}

    if(respData.uData.trainer) {
      this.trainer = respData.uData.trainer;
    }

    this.courses = respData.uData.courses;
  }

  async deleteCourse(index: number) {
    if(confirm("Are you sure you want to delete this course?")) {
      try {
        const token = 'lll' //await (await this.authUser.currentUser).getIdToken();
        const resp = await this.pService.postRequest('/removecourse', {course_id: this.courses[index].id}, token).toPromise();
        if(resp.status) {
            //remove the course
            this.courses.splice(index, 1);
            alert(resp.msg);
        }
        else {
          alert('Error: '+resp.msg);
        }

      }
      catch(e) {
        alert('Seems you are offline, check and try again! '+e);
      }
    }
  }

  async update() {
    //check for any existing pending update
    this.isOperationInProgress = true;

    try {
      if (this.pending_update.page) {
        //handle page pending updates here
        //await this.db.collection("vdomain").doc(this.page_data_id).set(this.tp);
        //objRef.set(this.tp).then(() => {
          //this.pending_update.page = false;
        //})
        this.pending_update.page = false;
      }

      if (this.pending_update.profile) {
        //handle profile pending update
        let uname = this.trainer.name;
        let photoURL = this.trainer.displayPhoto.url;

        /*let u = await this.authUser.currentUser;

        await u.updateProfile({ displayName: uname, photoURL: photoURL});

        //also check if user has an account and update it here
        await this.db.collection("dbusers").doc(this.user.uid).set(this.trainer);
        this.pending_update.profile = false;*/
      }

      //update the trainers collection
      /*const uData = await this.db.collection('trainers').doc(this.user.uid).get().toPromise();
      if(uData.exists) {
        await uData.ref.update({'page.bg_image': this.tp.bg_image.url, 'page.bg_thumbnail': this.tp.bg_image.url, 'page.logo': this.tp.logo.url, 'page.title': this.tp.title, position: this.trainer.position, 'page.subtitle': this.tp.subtitle, 'page.intro_video': this.tp.intro_video.url});
      }
      else {
        await this.db.collection('trainers').doc(this.user.uid).set({account_type: 'NK', approval_status: false, about: this.trainer.about, position: this.trainer.position, category: this.trainer.category, school: this.trainer.school, subcategories: this.trainer.subcategories, languages: this.trainer.languages, name: this.trainer.name, top: false, page: {bg_image: this.tp.bg_image.url, domain: this.tp.domain, logo: this.tp.logo.url, title: this.tp.title, subtitle: this.tp.subtitle, intro_video: this.tp.intro_video.url, bg_thumbnail: null}});
      }*/

      alert("You have successfully saved, Changes!");
      this.isOperationInProgress = false;
    }
    catch(e) {
      alert('Error '+e);
    }
  }

  showUpload(type: string, title: string) {
    this.isUploaderShowing = true;
    this.uploadType = type;
    this.uploadTitle = title;
  }

  getUploadURL($event) {
    //this.uploadURL = $event;
    let resp = new cFile();
    resp.file = $event.file;
    resp.url = $event.url;
    //determine which operation triggers the upload
    if(this.uploadType == 'profile_image') {
      this.trainer.displayPhoto.url = resp.url;
      this.trainer.displayPhoto.file = resp.file;
      this.pending_update.profile = true;
    }
    else if(this.uploadType == 'bg_image') {
      this.tp.bg_image.url = resp.url;
      this.tp.bg_image.file = resp.file
      this.pending_update.page = true;
    }
    else if(this.uploadType == 'page_logo') {
      this.tp.logo.url = resp.url;
      this.tp.logo.file = resp.file
      this.pending_update.page = true;
    }
    else if(this.uploadType == 'intro_general') {
      this.tp.intro_video.url = resp.url;
      this.tp.intro_video.file = resp.file
      this.pending_update.page = true;
      this.videoSources.push({ src: resp.url });
    }
    else {
      alert("Unable to determine the file type association!");
    }

  }

  removeIntroVideo() {
    //carryout the remove intro video action here

    if (confirm("Are you sure you want to delete this video")) {
      //alert("Functionality Presently Disabled!");
      if (this.tp.intro_video.file != null) {
        this.isOperationInProgress = true;
        /*let rootRef = this.fStorage.storage.ref()
        let fRef = rootRef.child(this.tp.intro_video.file);*/
        /*fRef.delete().then(() => {
          this.db.collection("vdomain").doc(this.page_data_id).update({ intro_video: { file: null, url: null } }).then((rr) => {
            this.tp.intro_video.url = null;
            this.tp.intro_video.file = null;
            this.isOperationInProgress = false;
          })
        }).catch((error) => {
          alert("Error Occured While trying to delete this item!");
        })*/
      }
    }
  }

  checkChanges($event) {
    if ($event) {
      this.pending_update.page = true;
    }
  }

  showCoursePreview(index: number) {
    this.currentCourse = this.courses[index];
    this.course_video_source = [];
    if(this.currentCourse.intro_video) {
      if(this.currentCourse.intro_video.url != null){
        this.course_video_source.push({src: this.currentCourse.intro_video.url});
      }
    }
    //bring up the dialog
    this.mService.open('modal1');
  }

  previewCourseVideo(section: number, topic: number) {
    this.course_video_source = [];
    if(this.currentCourse.sections[section].topics[topic].files[0].url != null) {
      this.course_video_source.push({src:this.currentCourse.sections[section].topics[topic].files[0].url});
    }
    else {
      alert("You have not uploaded any content for this topic!");
    }
  }

  publishCourse(cs: any) {
    //const cs: Course = this.courses[index];
    if(cs.data.sections){
      if(cs.data.sections.length != 0) {
          if(confirm("Are you sure you want to publish this course?")) {
          /*this.db.collection("courses").doc(cs.id).ref.update({ispublished: true}).then(dc=>{
            alert("Course Successfuly published, learners can now enroll and take this course");
            //this.courses.data.ispublished = true;
            cs.data.ispublished = true;
          }).catch(err=>{
            alert('Seems you are offline '+err);
          })*/
        }
      }
      else {
        alert("Cannot publish this Course because it contains empty sections");
      }
    }
    else {
      alert("This course does not contain any section or topics, hence cannot published");
    }
  }

  closeDialog(id:string){
    this.mService.close(id);
  }

  pollData() {
    //const collection = this.db.collection<pageSettings>('vdomain', ref => ref.where('trainer', '==', this.user.uid));
    /*const uObject = collection.valueChanges().pipe(
      map(pageObjects => {
        if (pageObjects.length != 0) {
          const uObj = pageObjects[0];
          this.tp = uObj;
        }
      })
    );*/

    /*collection.snapshotChanges().pipe(map(tPages => {
      //alert(tPages.length);
      const tp = tPages[0];
      if (tp) {
        //this.tp = tp.payload.doc.data() as TrainerPage;
        //this.page_data_id = tp.payload.doc.id;
        return tp.payload.doc.data() as pageSettings;
      }
      return null;
    }))*/
  }

  listenCloseUploader($event) {
    this.isUploaderShowing = $event;
  }

  getTitle($event) {
    this.tp.title = $event;
  }

  getSubtitle($event) {
    this.tp.subtitle = $event;
  }

  getDisplayName($event) {
    this.trainer.name = $event
    this.pending_update.profile = true;
  }

  getDisplayPosition($event) {
    this.trainer.position = $event
    this.pending_update.profile = true;
  }

}

