import React, { useEffect , useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    // const [data, setData]=useState([]);
    // useEffect(() => {
    //     fetch('https://api.github.com/users/SrijanPoddar')
    //         .then(response => response.json())
    //         .then(data => setData(data))
    // },[])

    const data = useLoaderData();

  return (
    <div className='text-center m-4 bg-gray-300'>Github followers : {data.followers}
    <img src={data.avatar_url} alt="Git Picture" width={300}/>
    </div>
  )
}

export default Github

export const githubLoader = async () => {
    const response = await fetch('https://api.github.com/users/SrijanPoddar');
    if (!response.ok) {
        throw new Error('Failed to fetch GitHub user');
    }
    return response.json();
};      