import axios, { type AxiosRequestConfig } from 'axios';
// 获取数据
export const fetchLearningCenterData = async (id: number) => {
    const config: AxiosRequestConfig = {
        method: 'get',
        url: `/api/course/knowledgeGraph/learningCenter?id=${id}`,
        headers: { 
            'uaer': 'Apifox/1.0.0 (https://apifox.com)'
        }
    };

    try {
        const response = await axios(config);
        return response.data;
    } catch (error) {
        console.error('获取学习中心数据失败:', error);
        throw error; // 抛出错误以便在调用时处理
    }
};
// 添加数据
export const sendLearningCenterData = async (): Promise<any> => {
  const data: object = {};
  const config: AxiosRequestConfig = {
    method: 'post',
    url: '/api/course/knowledgeGraph/learningCenter',
    headers: {
      'Uuser': 'Apifox/1.0.0 (https://apifox.com)',
      'Content-Type': 'application/json'
    },
    data: data
  };

  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error; // 可以根据需要抛出错误
  }
};
