
function getPosts(){return JSON.parse(localStorage.getItem('posts')||'[]');}
function savePosts(p){localStorage.setItem('posts',JSON.stringify(p));}
function createPost(){
 const title=document.getElementById('title').value;
 const content=document.getElementById('content').value;
 let posts=getPosts();
 posts.unshift({title,content,likes:0,comments:[]});
 savePosts(posts);
 alert('Post created');
 location.href='blog.html';
}
function render(){
 let el=document.getElementById('posts');
 if(!el) return;
 let posts=getPosts();
 el.innerHTML=posts.map((p,i)=>`
 <div class='card'>
 <h2>${p.title}</h2>
 <p>${p.content}</p>
 <button onclick='likePost(${i})'>Like (${p.likes})</button>
 <input id='c${i}' placeholder='Comment'>
 <button onclick='commentPost(${i})'>Comment</button>
 <ul>${p.comments.map(c=>`<li>${c}</li>`).join('')}</ul>
 </div>`).join('');
}
function likePost(i){let p=getPosts();p[i].likes++;savePosts(p);render();}
function commentPost(i){let p=getPosts();let v=document.getElementById('c'+i).value;p[i].comments.push(v);savePosts(p);render();}
render();
