import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Course } from 'src/app/models/course';
import { ModaldialogService } from 'src/app/modules/customdialog/modaldialog.service';
import { AppserviceService } from 'src/app/services/appservice.service';

@Component({
  selector: 'app-createdcontents',
  templateUrl: './createdcontents.component.html',
  styleUrls: ['./createdcontents.component.css']
})
export class CreatedcontentsComponent implements OnInit {
  courses: any = [];
  course_video_source = [];

  currentCourse: Course = new Course();

  isOperationInProgress = false;

  constructor(private routes: ActivatedRoute, private pService: AppserviceService, private mService: ModaldialogService) { }

  ngOnInit() {
    const dt = this.routes.snapshot.data;
    if(dt.data.data) {
      this.courses = dt.data.data;
    }
  }

  async deleteCourse(index: number) {
    if(confirm("Are you sure you want to delete this course?")) {
      try {
        const token = 'lskskks'; //await (await this.authUser.currentUser).getIdToken();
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

  closeDialog(id:string){
    this.mService.close(id);
  }

  publishCourse(cs: any) {
    //const cs: Course = this.courses[index];
    if(cs.data.sections){
      if(cs.data.sections.length !== 0) {
          if(confirm("Are you sure you want to publish this course?")) {
            //notify learners that this course was just published
            this.isOperationInProgress = true;

            /*this.pService.fireauth.currentUser.then(u=>{
              u.getIdToken().then(token=>{
                this.pService.postRequest('/mb/publish-course', {course_id: cs.id}, token).subscribe(resp=>{
                  if(resp.status === true) {
                    //this.db.collection("courses").doc(cs.id).ref.update({ispublished: true}).then(dc=>{
                    alert("Course Successfuly published, learners can now enroll and take this course");
                    //this.courses.data.ispublished = true;
                    cs.data.ispublished = true;
                  }
                  else {
                    alert(resp.msg);
                  }
                  this.isOperationInProgress = false;
                },(err=>{
                  alert('Seems you are offline '+err);
                  this.isOperationInProgress = false;
                })
              )
              }).catch(e=>{
                alert("Error: Unable to connect to server, please check you internet connection");
                this.isOperationInProgress = false;
              })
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

}

