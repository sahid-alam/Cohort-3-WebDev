// custom hook

import axiosInstance from "../api/axiosInstance";
import { useEffect, useState } from "react";
import { ContentType } from "../config/contentTypes";

interface ContentItem {
  _id: string;
  title: string;
  link: string;
  type: ContentType;
}

export function useContent(){
    const [contents, setContents] = useState<ContentItem[]>([]);

    const fetchdata = async () => {
        try {
            const response = await axiosInstance.get('/api/v1/content')
            setContents(response.data.content)
        } catch (err) {
            console.error('Error fetching data:', err);
            // Axios interceptor handles auth errors
        }
    };

    useEffect(() => {
        fetchdata();
        // let interval = setInterval(() => {
        //     fetchdata();
        // }, 10*1000);

        // return () => clearInterval(interval)
    },[])

    return {contents, setContents, fetchdata}; // donot forget to return
}
