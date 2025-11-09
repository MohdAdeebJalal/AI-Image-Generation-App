import React, { useEffect, useState } from 'react'
import {Card,FormFeild,Loader} from '../components'


const RenderCards = ({data,title})=>{
  // if(data?.length > 0){
  //   return data.map((post)=><Card key={post._id} {...post}/>)
  // }  
  // return (
  //     <h2 className='mt-5 font-bold text-[#6449ff] text-xl uppercase'>{title}</h2>
  //   )
  }
  

const Home = () => {
  const[loading,setLoading] = useState(false);
  const[allPost,setAllPost] = useState(null);
  const [searchText, setsearchText] = useState('');

  // useEffect(() => {
  //   const fetchPost = async() => {
  //     try {
  //       setLoading(true);
  //       const response = await fetch('http://localhost:8080/api/post',{
  //         method :'GET',
  //         headers : {
  //           'Content-Type' : 'application/json',
  //         },
  //       })
  //       if(response.ok){
  //         const result = await response.json();
  //         setAllPost(result.data.reverse);
  //       }
        
  //     } catch (error) {
  //       alert(error); 
  //     }
  //     finally{
  //       setLoading(false);
  //     }

  //   }
  //   fetchPost();

  // },[]);
  return (
   <section className='max-w-7xl max-auto'>
    <div>
      <h1 className='font-extrabold text-[32px] text-[#222328]'>The Community ShowCase</h1>
      <p className='mt-2 text-[18px] text-[#666e75] max-w[500px]'>Browse through the imaginative and visually stunnig images genereted by DALL-E AI</p>
    </div>

    <div className='mt-16'>
      <FormFeild/>
    </div>

    <div className='mt-10 flex justify-center items-center'>
      {loading ? (
        <div>
        <Loader/>
        </div>
      ):(
        <>
        {searchText && (
          <h1 className='font-medium text-[#666e75] text-xl mb-3'> Showing results for <span className='text-[#222328]'>{searchText}</span></h1>
        )}

        <div className='grid lg:grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 grid-cols-1 gap-3'>
          {searchText ? (
            <RenderCards 
            data = {[]}
            title="No search result found"
            />
          ):(
            <RenderCards
            data={[allPost]}
            title="No Post found"
            />
          )}

        </div>
        </>
      )}

    </div>
    

   </section>
  )
}

export default Home
