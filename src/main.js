import "./style.css";
import { createPostComponent } from "./createPost";
import {
  commentComponent,
  postComponent,
  postsDisplayComponent,
} from "./postsDisplay";
import { posts } from "./postData";

/* get the main element */
const main = document.querySelector("main");

/* insert the create post element and feeds/posts display element insertAdjacentHtml to control order of rendering items */
main.insertAdjacentHTML("afterbegin", createPostComponent());
main.insertAdjacentHTML("beforeend", postsDisplayComponent());

/* make sure the the posts parent div has been rendered before attaching child post div elements to it. pass it as callback function */
const postDisComponent = () => document.getElementById("posts-div");

displayPosts(postDisComponent(), posts);

/* function to display the posts contained in the posts object dynamicaly, taking a callback function that ensure the parent div has been renderd. */
function displayPosts(postsDisplayComponent, posts) {
  //if component not rendered exit function
  if (!postsDisplayComponent) {
    console.log("No component");
    return;
  }
  /* create individual post html as a string from posts object using map and joining the array to create unified html component string. use innter html to embed html to the parent posts div  */
  const postsHtml = posts.map(postComponent).join("");
  postsDisplayComponent.innerHTML = postsHtml;

  /* make sure the the comments parent elements have been rendered before attaching child comment elements to it. pass it as callback function */
  const commentsComp = () => document.querySelectorAll(".comments");

  displayComments(commentsComp(), posts);

  /* function to display the comments contained in the individual posts dynamicaly, taking a callback function that ensure the comments elements have been rendered. */
  function displayComments(commentComp, posts) {
    if (!commentComp.length === 0) {
      console.log("comments components missing");
      return;
    }

    /* use for each on the comments components array returned by callback function to retrieve indidual posts and using map on their comments array to return a string of html comment elements and embed them in the inner html of the comment components*/
    commentComp.forEach((component, index) => {
      const commentHtml = posts[index].comments.map(commentComponent).join("");
      component.innerHTML = commentHtml;
    });
  }
}

//todo: Add comments dynamically to the posts using the add comments form.
