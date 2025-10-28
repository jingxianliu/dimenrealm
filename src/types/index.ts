export interface ApiResponse<T> {
  status: number;
  msg: string;
  data: T;
}

export interface ImageGenerationTask {
  task_id: string;
}

export interface GeneratedImage {
  img_url: string;
  height: number;
  width: number;
  img_approve_conclusion: string;
}

export interface ImageGenerationResult {
  task_id: string;
  task_status: string;
  task_progress: number;
  sub_task_result_list: {
    sub_task_status: string;
    final_image_list: GeneratedImage[];
  }[];
}

export interface StyleTemplate {
  id: string;
  name: string;
  preview: string;
  description: string;
  category: string;
}

export interface UserWork {
  id: string;
  title: string;
  image: string;
  style: string;
  likes: number;
  author: string;
  createdAt: string;
}