import { useState, useEffect } from "react";
import { ref, push, set, onValue, off, serverTimestamp } from "firebase/database";
import { database } from "@/lib/firebase";
import { Post, InsertPost } from "@shared/schema";

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const postsRef = ref(database, 'posts');
    
    const unsubscribe = onValue(postsRef, (snapshot) => {
      if (snapshot.exists()) {
        const postsData = snapshot.val();
        const postsArray = Object.keys(postsData).map(key => ({
          id: key,
          ...postsData[key]
        }));
        
        // Sort by timestamp (newest first)
        postsArray.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setPosts(postsArray);
      } else {
        setPosts([]);
      }
      setLoading(false);
    });

    return () => {
      off(postsRef, 'value', unsubscribe);
    };
  }, []);

  const createPost = async (postData: Omit<InsertPost, 'timestamp'>) => {
    try {
      const postsRef = ref(database, 'posts');
      const newPostRef = push(postsRef);
      
      const newPost: Post = {
        ...postData,
        id: newPostRef.key!,
        timestamp: new Date().toISOString(),
        likes: [],
        comments: [],
      };
      
      await set(newPostRef, newPost);
      return newPost;
    } catch (error) {
      throw error;
    }
  };

  const toggleLike = async (postId: string, userId: string) => {
    try {
      const post = posts.find(p => p.id === postId);
      if (!post) return;

      const likes = post.likes || [];
      const isLiked = likes.includes(userId);
      
      const updatedLikes = isLiked 
        ? likes.filter(id => id !== userId)
        : [...likes, userId];
      
      const postRef = ref(database, `posts/${postId}/likes`);
      await set(postRef, updatedLikes);
    } catch (error) {
      throw error;
    }
  };

  return {
    posts,
    loading,
    createPost,
    toggleLike,
  };
}
