export class Section {
    title: string = "Enter Section Title";
    position: number;
    topics: Topic[];
  }
  
  export class Content {
    type: string;
    url: string;
  }

  export class FileUpload {
      file: string;
      url: string;
  }
  
  export class Topic {
    title: string;
    files: [{ type: null, url: null, file: null }];
  }
  
  export class Course {
    title: string;
    overview: string;
    intro_video: FileUpload;
    author: string;
    currency: string;
    amount: number = 0;
    category: string;
    thumbnail: string;
    ispublished: boolean = false;
    sections: Section[];
    resources: string[];
  
    constructor() { }
  }
