import axios, { AxiosResponse } from "axios";

// 定义类型
interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  msg?: string;
}

interface GenerateImageParams {
  cartoon_type?: number;
  image?: File;
  prompt?: string;
}

interface GenerateImageResponse {
  requestId?: string;
  task_id?: string;
}

interface ImageTaskData {
  success?: boolean,
  status?: string,
  result?: string,
  images?: any;
  msg?: string;
}

// 后端API实际响应类型
interface BackendApiResponse<T = {status: '', result: '', requestId: ''}> {
  success: boolean;
  data?: T;
  msg?: string
}

// 使用免费的公开API接口
const apiClient = axios.create({
  baseURL: 'https://api.dimenrealm.com/api',
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// API响应拦截器 - 修正处理逻辑
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // 直接返回后端的数据，不包装success属性
    return response.data;
  },
  (error: any) => {
    console.error("API 请求错误:", error);
    if (error.code === 'ECONNABORTED') {
      throw new Error('请求超时，请稍后重试');
    }
    throw error;
  }
);

// 模拟延迟函数
// const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

const api = {
  // 图生图
  generateImage: async (data: GenerateImageParams): Promise<ApiResponse<GenerateImageResponse>> => {
    console.log('生成图片请求:', data);
    
    try {
      const formData = new FormData();
      if (data.cartoon_type !== undefined) {
        formData.append('cartoon_type', data.cartoon_type.toString());
      }
      if (data.image) {
        formData.append('image', data.image);
      }

      const response: BackendApiResponse<{ requestId: string }> = await apiClient.post(
        '/image/uploadCartoon', 
        formData,
        { 
          headers: { 
            'Content-Type': 'multipart/form-data' 
          } 
        }
      );
      
      // 根据后端响应结构处理
      if (response.success) {
        return {
          success: true,
          data: {
            requestId: response.data?.requestId as string
          }
        };
      } else {
        return {
          success: false,
          msg: response.msg || '生成图片失败'
        };
      }
    } catch (error: any) {
      console.error('生成图片失败:', error);
      return {
        success: false,
        msg: error.message || '生成图片失败，请稍后重试'
      };
    }
  },
  
  // 查询生成结果接口
  getImageResult: async (task_id: string): Promise<ApiResponse<ImageTaskData>> => {
    
    try {
      const response: BackendApiResponse<{status: string, result: string}> = await apiClient.get(`/image/task/${task_id}`);
      
      // 根据后端响应结构处理
      if (response.success) {
        return {
          success: true,
          data: {
            status: response.data?.status as string,
            result: response.data?.result as string
          }
        };
      } else {
        return {
          success: false,
          msg: response.msg || '查询失败'
        };
      }
    } catch (error: any) {
      console.error('查询图片结果失败:', error);
      return {
        success: false,
        msg: error.message || '查询图片结果失败'
      };
    }
  },

  generateTextToImage: async (data: GenerateImageParams): Promise<ApiResponse<GenerateImageResponse>> => {
    
    try {
      const params = {
        "prompt": data.prompt,
        "negative_prompt": "模糊,低质量",
        "size": "1328*1328",
        "n": 1,//数量
        "prompt_extend": true, //是不是自动扩展
        "watermark": false//是不是添加水印
      }

      const response: BackendApiResponse<{ task_id: string, result: { request_id: string } }> = await apiClient.post(
        '/qianwen/text-to-image', 
         params,
      );
      // 根据后端响应结构处理
      if (response.success) {
        return {
          success: true,
          data: {
            task_id: response.data?.task_id as string,
            requestId: response.data?.result?.request_id as string
          }
        };
      } else {
        return {
          success: false,
          msg: response.msg || '生成图片失败'
        };
      }
    } catch (error: any) {
      console.error('生成图片失败:', error);
      return {
        success: false,
        msg: error.message || '生成图片失败，请稍后重试'
      };
    }
  },

   // 查询生成结果接口
  getTextToImageResult: async (task_id: string): Promise<ApiResponse<ImageTaskData>> => {
    
    try {
      const response: BackendApiResponse<{status: string, images: []}> = await apiClient.get(`/qianwen/task/${task_id}`);
      
      // 根据后端响应结构处理
      if (response.success) {
        return {
          success: true,
          data: {
            status: response.data?.status as string,
            images: response.data?.images 
          }
        };
      } else {
        return {
          success: false,
          msg: response.msg || '查询失败'
        };
      }
    } catch (error: any) {
      console.error('查询图片结果失败:', error);
      return {
        success: false,
        msg: error.message || '查询图片结果失败'
      };
    }
  },
};

export default api;