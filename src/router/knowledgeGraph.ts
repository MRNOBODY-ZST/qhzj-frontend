import axios, { type AxiosRequestConfig } from 'axios';

// node GET 请求配置
const getConfig: AxiosRequestConfig = {
    method: 'get',
    url: '/api/course/knowledgeGraph/node?id=0',
    headers: {
        'user': 'Apifox/1.0.0 (https://apifox.com)'
    }
};
// edge GET 请求配置
const getEdge: AxiosRequestConfig = {
    method: 'get',
    url: `/api/course/knowledgeGraph/edge?id=1`,
    headers: {
        'user': 'Apifox/1.0.0 (https://apifox.com)'
    }
};

//node POST 请求数据
const postData = {
    id: null,
    coureseId: "1848483086508179458",
    content: "C++",
    difficulty: "hard",
    importance: 1,
    groupId: 0,
    type: 0
};

//node POST 请求配置
const postConfig: AxiosRequestConfig = {
    method: 'post',
    url: '/api/course/knowledgeGraph/node',
    headers: {
        'user': 'Apifox/1.0.0 (https://apifox.com)',
        'Content-Type': 'application/json'
    },
    data: postData
};

//edge POST 请求配置
const postEdge: AxiosRequestConfig = {
    method: 'post',
    url: '/api/course/knowledgeGraph/edge',
    headers: {
        'user': 'Apifox/1.0.0 (https://apifox.com)',
    }
};

// 导出接口
export const fetchData = () => axios(getConfig);
export const sendData = () => axios(postConfig);
export const fetchEdgeData = () => axios(getEdge);
export const sendEdgeData = () => axios(postEdge);
  