import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModaldialogService } from 'src/app/modules/customdialog/modaldialog.service';
import { AppserviceService } from 'src/app/services/appservice.service';
import { DndDropEvent } from 'ngx-drag-drop';
import { LinkNavigationService } from '../../navlink.service';
import { Auth } from 'aws-amplify';


declare var FB: any;

export class cFile {
  url: string;
  file: string;
  transcript: string;

  constructor(){}
}

@Component({
  selector: 'app-createcontent',
  templateUrl: './createcontent.component.html',
  styleUrls: ['./createcontent.component.css']
})
export class CreatecontentComponent implements OnInit {

  currentStep: number = 1;

  lms_course: any = {
    title: null,
    description: null,
    course_type: null,
    course_instructor: null,
    course_owner: null,
    intro_video_url: null,
    course_thumbnail_url: null
  };

  course_create_init = true;

  transcript_text = null;
  transcript_section = 0; transcript_topic = 0;

  //course: createCourse = new createCourse();
  isValid: boolean = true;

  isUploaderShowing: boolean = false;
  uploadType: string;
  uploadTitle: string = "Intro Video";

  curr_course_id: string = null;

  hasChanges = false;

  hasUnsavedSection = true;
  hasUnsavedTopic = true;

  isSaveOperationInProgress = false;

  //get the current section and topic index
  current_topic_index: number = 0;
  current_section_index: number = 0;
  current_file_index = 0;
  current_quiz_section = 0;

  current_preview_quiz = [];
  preview_quiz_section_title = null;
  preview_section_index = 0;

  uploadURL = { file: null, url: null };

  intro_videoSources = [];

  isOperationInProgress: boolean = false;

  topic_saved_tracker = [
    [{ is_saved: false }]
  ]

  isSwapChangesPending = false;

  showQuiz = false;

  course_video_source = [];
  previewTitle = null;

  isCourseIntroVideo = false;

  //create a new json object to hold the course information
  course = {
    title: null,
    title_url_string: null,
    overview: null,
    intro_video: { file: null, url: null },
    author: null,
    currency: null,
    amount: 0,
    purchase_type: "lifetime",
    duration_number: null,
    duration_type: "",
    yearly_amount: 0,
    quarterly_amount: 0,
    biannualy_amount: 0,
    instructor_name: null,
    plans: {
      monthly: {amount: 0, available: false, months: 1},
      quarterly: {amount: 0, available: false, months: 3},
      biannually: {amount: 0, available: false, months: 6},
      annually: {amount: 0, available: false, months: 12}
    },
    category: null,
    thumbnail: null,
    ispublished: false,
    sections: [{
      title: null,
      topics: [
        {
          title: null,
          files: [{ type: null, url: null, file: null }],
          id: null,
          transcript: null
        }
      ],
      quiz:[],
      resources: []
    }],
    resources: [{
      file: null,
      type: null,
      url: null
    }]
  }

  quiz = {
    question: null,
    options: [
      { text: null, is_selected: false },
      { text: null, is_selected: false },
      { text: null, is_selected: false },
      { text: null, is_selected: false }
    ]
  }

  topic = {
    title: null,
    files: {
      url: null,
      file: null,
      type: null
    },
    transcript: null,
    id: null
  }

  defaultBodyText = "This is the Dialog Body!";

  section = {
    title: null,
    topics: [],
    quiz: [],
    resources: []
  }

  plans = {
    monthly: {amount: 0, available: false, months: 1},
    quarterly: {amount: 0, available: false, months: 3},
    biannually: {amount: 0, available: false, months: 6},
    annually: {amount: 0, available: false, months: 12}
  }
  //introJS = introJs();

  constructor(private route: ActivatedRoute, private appService: AppserviceService,  private dService: ModaldialogService, private ls:LinkNavigationService) {
  }

  ngOnInit() {
    //check if there is an id and set the id to the current id
    if(this.route.snapshot.paramMap.has('id')){
      const uData = this.route.snapshot.data;
      this.lms_course = uData.data.course_data;
      this.curr_course_id = this.lms_course.course_id;
      this.course_create_init = false;



          //show that the course progress is saved
      this.course.sections.forEach((element, index)=>{
          this.topic_saved_tracker[index] = [];
          for(let i=0; i<element.topics.length; i++) {
          this.topic_saved_tracker[index].push({is_saved: true});
        }
      })

      this.hasUnsavedSection = false;
      this.hasUnsavedTopic = false;
    }
    


  }

  selectMediaType(type: string) {
    this.lms_course.course_type = type;
    this.course_create_init = false;
  }

  switchStep(step: number) {
    //handle the switching of steps here
    this.currentStep++;
    this.currentStep = step;
  }

  showNext() {
    //let next_step = this.currentStep+1;
    /*if(next_step == 2) {
      if(this.curr_course_id == null) {
        this.dService.open('modal3');
      }
    }*/
    if ((this.currentStep + 1) <= 3) {
      ++this.currentStep;
    }
    //this.dService.getModalCount();
    //if (this.currentStep == 3) {
      //this.introJS.start();
    //}


  }

  showPrevious() {
    if ((this.currentStep - 1) >= 1) {
      --this.currentStep;
    }
  }

  showUploadDialog(type: string, title: string) {
    if(type === 'intro_course') {
      this.isCourseIntroVideo = true;
    }
    this.isUploaderShowing = true;
    this.uploadTitle = title;
    this.uploadType = type;
  }

  showCourseUploadDialog(type: string, title: string, section: number, topic: number) {
    this.isUploaderShowing = true;
    this.uploadTitle = title;
    this.uploadType = type;
    this.current_section_index = section;
    this.current_topic_index = topic;
  }

  getUploadURL($event) {
    //this.uploadURL = $event;
    let fl = new cFile();
    fl = $event;
    //determine which operation triggers the upload
    switch (this.uploadType) {
      case 'intro_course':
        this.course.intro_video.url = fl.url;
        this.course.intro_video.file = fl.file;
        //get the url for video display
        this.intro_videoSources.push({ src: fl.url });
        this.hasChanges = true;
        break;

      case 'course_thumbnail':
          this.course.thumbnail = fl.url;
          this.hasChanges = true;
          break;

      case 'course_upload_video':
        this.course.sections[this.current_section_index].topics[this.current_topic_index].files[this.current_file_index] = { type: 'Video', url: fl.url, file: fl.file };
        break;

      case 'course_upload_audio':
        this.course.sections[this.current_section_index].topics[this.current_topic_index].files[this.current_file_index] = { type: 'Audio', url: fl.url, file: fl.file };
        break;

      case 'course_upload_resource':
        //this.course.resources.push({ file: fl.file, type: null, url: fl.url });
        if(!this.course.sections[this.current_section_index].resources) this.course.sections[this.current_section_index].resources = [];
        this.course.sections[this.current_section_index].resources.push({title: null, file: fl.url});
        this.isSwapChangesPending = true;
        break;

      default:
        this.appService.showAlert("Error", "Unable to determine the file type association!");
    }

  }

  addSection() {
    if ((!this.hasUnsavedSection) && (!this.hasUnsavedTopic)) {
      if (typeof this.course.sections == "undefined") this.course.sections = [];
      //add a default topic after adding the section
      let section = {
        title: null,
        topics: [],
        quiz: [],
        resources: []
      }
      this.course.sections.push(section);
      //get the last index
      this.current_section_index = this.course.sections.length - 1;

      //add the default topic for this section
      this.course.sections[this.current_section_index].topics = [];

      //the the default section tracker
      this.topic_saved_tracker[this.current_section_index] = [];
      //add the default topic for this section
      this.addTopic(this.current_section_index);
      //initialize these variables to track changes
      this.hasUnsavedSection = this.hasUnsavedTopic = true;

      //set the current topic
      this.current_topic_index = 0;
    }
    else {
      this.appService.showAlert("Notice", "You have unsaved topic or section, check and try again");
    }
  }

  addTopic(section: number) {
    if (!this.hasUnsavedTopic) {
      //if (typeof this.course.sections[index].topics == "undefined") this.course.sections[index].topics = [];
      const topic_id = this.generate_random_string(7);
      this.course.sections[section].topics.push({ title: null, files: [{ type: null, url: null, file: null }], id:topic_id, transcript: null});
      this.current_topic_index = this.course.sections[section].topics.length - 1;
      this.topic_saved_tracker[section][this.current_topic_index] = { is_saved: false };
      this.hasUnsavedTopic = true;
    }
    else {
      this.appService.showAlert("Notice", "Please save the previous Topic before addition of a new Topic");
    }
  }

  removeTopic(section: number, index: number) {
    //get the index of the topic to remove
    if (index >= 0) {
      //handle the delete option
      this.appService.showConfirmDialog("Delete", "Are you sure you want to delete this Topic").afterClosed.subscribe(resp=>{
        if(resp) {
          this.course.sections[section].topics.splice(index, 1);
          //this.db.collection("courses").doc(this.curr_course_id).set(this.course).then(() => {
            //this.appService.showAlert("Success", "You have successfully removed topic from section!");
          //})
        }
      })
    }
  }

  editCourseTopic(section: number, topic: number) {
    this.topic_saved_tracker[section][topic].is_saved = false;
  }

  removeEmptyTopic(section: number, index: number) {
    if (index >= 0) {
      //handle the delete option
      this.appService.showConfirmDialog("Remove Topic", "Are you sure you want to delete this Topic").afterClosed.subscribe(resp=>{
        if (resp) {
          //remove the topic
          this.course.sections[section].topics.splice(index, 1);
          this.hasUnsavedSection = this.hasUnsavedTopic = false;
        }
      })
    }
  }

  generate_random_string(string_length){
    let random_string = '';
    let random_ascii;
    for(let i = 0; i < string_length; i++) {
        random_ascii = Math.floor((Math.random() * 25) + 97);
        random_string += String.fromCharCode(random_ascii)
    }
    return random_string
  }

  addCourse() {
    if ((this.lms_course.title != null) && (this.lms_course.title != "")) {
      Auth.currentSession().then(v=>{
        this.appService.postRequest('/user-course', this.lms_course, v.getIdToken().getJwtToken()).subscribe(s=>{
          this.isSaveOperationInProgress = false;
          if(s.status === true) {
            this.dService.open('modal1');
          }
          else {
            this.appService.showAlert("Error", s.msg);
          }
        })
      }).catch(e=>{
        console.log(e);
        this.isSaveOperationInProgress = false;
      })
      



      //if ((this.course.amount > 0) && (!isNaN(this.course.amount))) {
        /*if(this.curr_course_id != null) {
          let err = null;
          if(isNaN(this.course.amount)) err = "Amount must be numeric, check and try again";
          if(this.course.amount === null || this.course.amount === 0) err = "You must specify purchase amount for this course";
          if(this.course.purchase_type !== "lifetime") {
            if(isNaN(this.course.duration_number)) err = "Duration must be number only";
            if(this.course.duration_type.trim() === "") err = "Please select the duration type for the course purchase option";
          }
          if(err !== null) { this.appService.showAlert("Error", err); return }
          let docRef = null //this.db.collection("courses").doc(this.curr_course_id);
          this.isSaveOperationInProgress = true;
          docRef.update({thumbnail: this.course.thumbnail, instructor_name: this.course.instructor_name, intro_video: this.course.intro_video, title: this.course.title, overview: this.course.overview, amount: this.course.amount, plans: this.course.plans, purchase_type: this.course.purchase_type, duration_type: this.course.duration_type, duration_number: this.course.duration_number}).then(cs=>{
            this.dService.open('modal1');
            this.isSaveOperationInProgress = false;
          })
        }
        else {
          let err = null;
          if(isNaN(this.course.amount)) err = "Amount must be numeric, check and try again";
          if(this.course.amount === null || this.course.amount === 0) err = "You must specify purchase amount for this course";
          if(this.course.purchase_type !== "lifetime") {
            if(isNaN(this.course.duration_number)) err = "Duration must be number only";
            if(this.course.duration_type.trim() === "") err = "Please select the duration type for the course purchase option";
          }

          if(err !== null) { this.appService.showAlert("Error", err); return }
          this.course.author = null; //this.user.uid;
          this.course.title_url_string = this.course.title.replace(/[`~!@#$%^&*()_|+\-=?;:'",.<>\{\}\[\]\\\/]/gi, '').toLowerCase().replace(/  +/g, ' ').trim().replace(/\s/gi, '-');
          this.isSaveOperationInProgress = true;
          /*this.db.collection("courses").add(this.course).then((docRef) => {
            this.isSaveOperationInProgress = true;
            this.isValid = false;
            this.curr_course_id = docRef.id;
            this.dService.open('modal1');
          })
        }*/
    }
    else {
      this.appService.showAlert("Notice", "Please enter a valid title for your course");
    }
  }

  saveIntroVideo() {
    if (this.curr_course_id != null) {
      if (this.hasChanges) {
        if (this.course.thumbnail != null) {
          this.isOperationInProgress = true;
          //let docRef = this.db.doc("courses/"+this.curr_course_id);
          /*docRef.update({
            intro_video: this.course.intro_video,
            thumbnail: this.course.thumbnail
          }).then((rr) => {
            this.appService.showAlert("Success", "Course Thumbnail successfully Saved!, Click Ok to go to next step");
            this.showNext();
            this.hasChanges = false;
            this.isOperationInProgress = false;
          })*/
        }
      }
    }
    else {
      this.dService.open('modal2');
    }
  }

  swapSection(index: number, direction: string) {
    //get the direction and the position of the item in the course list
    if(this.course.sections.length > 1) {
      //check if the index requested exists
      //if(this.course.sections)
      if(direction === 'up') {
        //handle up
        if(index === 0) {
          return;
        }
        else {
          const temp1 = this.course.sections[index];
          const temp2 = this.course.sections[index-1];
          //swap now
          this.course.sections[index] = temp2;
          this.course.sections[index-1] = temp1;
          this.isSwapChangesPending = true;
        }
      }
      else {
        //handle down
        if(index === this.course.sections.length - 1) {
          return;
        }
        else {
          //swap here
          const temp1 = this.course.sections[index];
          const temp2 = this.course.sections[index+1];
          //swap now
          this.course.sections[index] = temp2;
          this.course.sections[index+1] = temp1;
          this.isSwapChangesPending = true;
        }
      }
    }
  }

  saveChanges() {
    if (this.curr_course_id != null) {
      this.isOperationInProgress = true;
      /*let docRef = this.db.collection("courses").doc(this.curr_course_id);
          docRef.set(this.course).then(() => {
            this.appService.showAlert("Success", "You have saved changes successfully!");
            this.isSwapChangesPending = false;
            this.isOperationInProgress = false;
          }).catch(err=>{
            this.appService.showAlert("Error", 'Oops...seems there is no Internet Connection available, please try again!');
          })*/
    }
  }

  removeIntroVideo() {
    //carryout the remove intro video action here
    this.appService.showConfirmDialog("Delete", "Are you sure you want to delete this thumbnail").afterClosed.subscribe(resp=>{
      if (resp) {
        //alert("Functionality Presently Disabled!");
        if (this.course.thumbnail != null) {
          this.isOperationInProgress = true;
          /*let rootRef = this.fStorage.storage.ref()
          //this.fStorage.storage.
          let fRef = this.fStorage.storage.refFromURL(this.course.thumbnail);
          fRef.delete().then(() => {
            this.db.collection("courses").doc(this.curr_course_id).update({ intro_video: { file: null, url: null }, thumbnail: null }).then((rr) => {
              this.course.intro_video = { file: null, url: null };
              this.course.thumbnail = null;
              this.isOperationInProgress = false;
            })
          }).catch((error) => {
            this.appService.showAlert("Error", "Error Occured While trying to delete this item!");
          })*/
        }
      }
    })

  }

  saveCourseTopic(section: number, topic: number) {
    //get a handle to the document
    if (this.curr_course_id != null) {
      this.isOperationInProgress = true;
      let docRef = null //this.db.collection("courses").doc(this.curr_course_id);

      //save the course information
      if (this.course.sections[section].title != null) {
        if (this.course.sections[section].topics[topic].title != null) {
          docRef.set(this.course).then(() => {
            this.hasUnsavedSection = this.hasUnsavedTopic = false;
            this.topic_saved_tracker[section][topic].is_saved = true;
            this.appService.showAlert("Success", "You have saved changes successfully!");
            this.isOperationInProgress = false;
          }).catch(err=>{
            this.appService.showAlert("Error", 'Oops...seems there is no Internet Connection available, please try again!');
          })
        }
        else {
          this.appService.showAlert("Error", "Cannot save record, You need to enter title for the selected topic");
          this.isOperationInProgress = false;
        }
      }
      else {
        this.appService.showAlert("Attention", "You must enter title for the current section");
        this.isOperationInProgress = false;
      }
    }
    else {
      this.dService.open('modal2')
      this.isOperationInProgress = false;
    }

  }

  previewCourseVideo(section:number, topic: number) {
    this.previewTitle = this.course.sections[section].topics[topic].title;
    this.course_video_source = [];
    this.course_video_source.push({src: this.course.sections[section].topics[topic].files[0].url});
    this.dService.open('modal3');
  }

  //add a new quiz
  addQuiz(section: number) {
    this.showQuiz = true;
    this.current_quiz_section = section;
  }

  saveQuestion() {
    //do data validation before addition of quiz
    if ((this.quiz.question != null) && (this.quiz.question != "")) {
      let option_entry_count = 0;
      let corrected_answer_selected = false;
      //check if answers are entered and may sure the correctd one is selected
      this.quiz.options.forEach(element => {
        if ((element.text == null) || (element.text == "")) {
          option_entry_count++;
        }

        if (element.is_selected) corrected_answer_selected = true;
      });

      if (option_entry_count > 2) {
        this.appService.showAlert("Attention", "You must enter answer for at least two options");
        return;
      }
      else if (!corrected_answer_selected) {
        this.appService.showAlert("Attention", "Error: Please select the correct answer from the option!");
        return;
      }

    }
    else {
      this.appService.showAlert("Attention", "Enter Quiz Question before submitting!");
      return;
    }

    //first of all check if the course has quiz
    if(typeof this.course.sections[this.current_quiz_section].quiz === 'undefined') {
      this.course.sections[this.current_quiz_section].quiz = [];
    }
    // let currentQuiz = {
    //   question: this.quiz.question,
    //   options: this.quiz.options
    // }
    this.course.sections[this.current_quiz_section].quiz.push({question: this.quiz.question, options: this.quiz.options});

    /*this.db.doc('courses/'+this.curr_course_id).update({"sections": this.course.sections}).then(()=>{
      this.resetQuiz();
      this.appService.showAlert("Success", "New Quiz Question Added");
    }).catch(err=>{
      this.appService.showAlert("Error", 'Error Occured: '+err);
    })*/

    /*let docRef = this.db.collection("quizes");
    docRef.add({
      course_id: this.curr_course_id,
      section: this.current_quiz_section,
      quiz: this.quiz
    }).then((rr) => {
      this.resetQuiz();
    })*/
  }

  closeQuiz() {
    this.showQuiz = false;
    this.resetQuiz();
  }

  resetQuiz() {
    this.quiz.question = null;
    this.quiz.options = [];
    for (let i = 0; i < 4; i++) {
      this.quiz.options.push({ text: null, is_selected: false });
    }
  }

  listenCloseUploader($event) {
    this.isUploaderShowing = $event;
    this.isCourseIntroVideo = $event;
  }

  getSectionTitle($event, section:number) {
    this.course.sections[section].title = $event;
  }

  getTopicTitle($event, section: number, topic: number) {
    this.course.sections[section].topics[topic].title = $event;
  }

  getCourseThumbnail($event) {
    this.course.thumbnail = $event;
    this.hasChanges = true;
  }

  openDialog(id: string) {
    this.dService.open(id)
  }

  closeDialog(id: string, action: string) {
    if (action != null) {
      if (action == 'navigate-step1') {
        this.switchStep(1);
      }
      else if (action == 'next') {
        this.showNext();
      }
      else if(action == 'preview') {
        this.dService.close(id);
        this.ls.navigate('/trainer/editpage');
      }
    }
    this.dService.close(id);
  }

  shareFB() {
    FB.ui({
      method: 'share',
      href: document.location.hostname+'/course/'+this.curr_course_id
    }, function(response){});
  }

  previewQuiz(i: number) {
    if((this.course.sections[i]) && (this.course.sections[i].quiz) && (this.course.sections[i].quiz.length !== 0)) {
      this.current_preview_quiz = this.course.sections[i].quiz;
      //get the section title
      this.preview_quiz_section_title = this.course.sections[i].title;
      this.preview_section_index = i;
      this.openDialog('quizModal');
    }
  }

  deleteQuizQuestion(question_index) {
    this.appService.showConfirmDialog("Delete", "Are you sure you want to delete this quiz question?").afterClosed.subscribe(resp=>{
      if(resp) {
        //splice the array
        this.current_preview_quiz.splice(question_index, 1);

        this.course.sections[this.preview_section_index].quiz = this.current_preview_quiz;

        //update the db
        /*this.db.doc('courses/'+this.curr_course_id).update({'sections': this.course.sections}).then(()=>{
          this.appService.showAlert("Success", "Quiz Question Removed Successfully!");
        })*/
      }
    })
  }

  openTranscriptDialog(section: number, topic: number) {
    //add transcript for topic
    this.transcript_text = null;
    this.transcript_section = section; this.transcript_topic = topic;
    if(this.course.sections[section].topics[topic].transcript) {
      this.transcript_text = this.course.sections[section].topics[topic].transcript;
    }
    this.openDialog('modal5');
  }

  saveTranscript() {
    if((this.transcript_text !== null) && (this.transcript_text !== "")) {
      this.course.sections[this.transcript_section].topics[this.transcript_topic].transcript = this.transcript_text;

      /*this.db.doc('courses/'+this.curr_course_id).update({sections: this.course.sections}).then(d=>{
        this.appService.showAlert("Success", "Transcript successfully updated");
      })*/
    }
  }

  getResourceFileName(rs: any) {
    /*const rsFile = this.fStorage.storage.refFromURL(rs.file);
    return rsFile.name;*/
  }

  removeResources(rs: any, section: number, resource_index: number) {
    this.appService.showConfirmDialog("Confirm", "Do you wish to delete/remove this resource file?").afterClosed.subscribe(resp=>{
      /*const rsFile = this.fStorage.storage.refFromURL(rs.file);
      rsFile.delete().then( ()=>{
        this.course.sections[section].resources.splice(resource_index, 1);
        this.db.doc('courses/'+this.curr_course_id).update({sections: this.course.sections}).then(()=>{
          this.appService.showAlert("Success", "Operation Completed Successfully");
        })
      })*/
    })
  }

  draggable = {
    // note that data is handled with JSON.stringify/JSON.parse
    // only set simple data or POJO's as methods will be lost 
    data: {section: 1},
    effectAllowed: true,
    disable: false,
    handle: false
  };

  getDragabbleData(i: number, j: number) {
    return {section: i, topic: j};
  }
  
  onDragStart(event:DragEvent) {
    console.log("drag started", JSON.stringify(event, null, 2));
  }
  
  onDragEnd(event:DragEvent) {
    console.log("drag ended", JSON.stringify(event, null, 2));
  }
  
  onDraggableCopied(event:DragEvent) {
    console.log("draggable copied", JSON.stringify(event, null, 2));
  }
  
  onDraggableLinked(event:DragEvent) {
    console.log("draggable linked", JSON.stringify(event, null, 2));
  }
    
  onDraggableMoved(event:DragEvent) {
    console.log("draggable moved", JSON.stringify(event, null, 2));
  }
      
  onDragCanceled(event:DragEvent) {
    console.log("drag cancelled", JSON.stringify(event, null, 2));
  }
  
  onDragover(event:DragEvent) {
    console.log("dragover", JSON.stringify(event, null, 2));
  }
  
  onDrop(event:DndDropEvent) {
    //console.log(event);
    const drop_index = event.index;
    const drag_section_index = event.data.section;
    const drag_topic_index = event.data.topic;
    let do_swap: boolean = false;
    let swap_topic1_index = -1;
    let swap_topic2_index = -1;

    if(drop_index === 0) {
      if(drag_topic_index > 0) {
        //move this topic to the beginning of the list
        swap_topic1_index = 0;
        swap_topic2_index = drag_topic_index;
        do_swap = true;
      }
    }
    else {
      if((drop_index - 1 > drag_topic_index) || (drop_index - 1 < drag_topic_index)) {
        swap_topic1_index = drop_index - 1;
        swap_topic2_index = drag_topic_index;
        do_swap = true;
      }
    }

    if(do_swap) {
      if(swap_topic2_index !== -1 && swap_topic1_index !== -1) {
        const temp_topic = this.course.sections[drag_section_index].topics[swap_topic1_index];
        const temp_topic2 = this.course.sections[drag_section_index].topics[swap_topic2_index];
        //swap
        this.course.sections[drag_section_index].topics[swap_topic1_index] = temp_topic2;
        this.course.sections[drag_section_index].topics[swap_topic2_index] = temp_topic;

        this.isSwapChangesPending = true;
      }
    }
    //console.log("dropped", JSON.stringify(event, null, 2));
  }


}

