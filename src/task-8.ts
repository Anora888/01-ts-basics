import axios from "axios";

export interface Post {
  userId: number; 
  id: number;
  title: string;
  body: string;
}
async function fetchPosts(): Promise<Post[]> {
  const response = await axios.get<Post[]>(
    'https://jsonplaceholder.typicode.com/posts'
  );
  
  
  return response.data;
}
fetchPosts().then((posts) => {

  console.log(`Кількість постів: ${posts.length}`);
  console.log(`Перший пост (Title): ${posts[0].title}`);
  console.log(`Перший пост (Body): ${posts[0].body.substring(0, 50)}...`);

});