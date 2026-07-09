import "./style.css";
import { createPostComponent } from "./createPost";
import { postComponent, postsDisplayComponent } from "./postsDisplay";
import { posts } from "./postData";

const main = document.querySelector("main");

main.insertAdjacentHTML("afterbegin", createPostComponent());
main.insertAdjacentHTML("beforeend", postsDisplayComponent());

const postDisComponent = () => document.getElementById("posts-div");

displayPosts(postDisComponent(), posts);

function displayPosts(postsDisplayComponent, posts) {
  if (!postsDisplayComponent) {
    console.log("No component");
    return;
  }

  const postsHtml = posts.map(postComponent).join("");
  postsDisplayComponent.innerHTML = postsHtml;
}
