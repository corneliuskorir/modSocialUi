export function postsDisplayComponent() {
  return `<div id="posts-div" class="flex flex-col gap-5">
    </div>`;
}

export function postComponent(post) {
  return `<div id='post-${post.id}' class="post rounded-lg shadow w-96 p-3 bg-white">
          <div class="post-info flex gap-2 items-center pb-3">
            <div class="rounded-full w-10 h-10 overflow-hidden">
              <img
                src=${post.profileImgUrl}
                alt=""
                class="w-full h-full object-cover"
              />
            </div>
            <div class="flex flex-col justify-center items-start">
              <p class="text-sm text-gray-600 font-semibold">
               ${post.user}
              </p>
              <p class="text-tiny/2 text-gray-300">${post.timeStamp}</p>
            </div>
            <div class="grow flex justify-end">
              <i class="bi bi-three-dots-vertical text-right"></i>
            </div>
          </div>

          <div class="caption flex gap-2 items-center pb-3">
            <p class="text-sm font-medium">${post.caption}</p>
          </div>

          <div class="post-img rounded overflow-hidden max-h-80">
            <img
              src=${post.imgUrl}
              alt=""
              class="w-full object-cover"
            />
          </div>

          <div class="flex items-center gap-3 pt-3 pb-5">
            <div class="flex gap-1 items-center">
              <i class="bi bi-hand-thumbs-up fill-blue-300"></i>
              <p class="font-semibold text-sm">${post.likesCount}</p>
            </div>
            <div class="flex gap-1 items-center justify-center">
              <i class="bi bi-chat-dots font-semibold"></i>
              <p class="font-semibold text-sm">${post.commentsCount}</p>
            </div>
            <div class="flex gap-1 items-center justify-center">
              <i class="bi bi-bookmark font-semibold"></i>
              <p class="font-semibold text-sm">${post.savedCount}</p>
            </div>
            <div class="grow flex justify-end items-center">
              <i class="bi bi-share font-semibold"></i>
            </div>
          </div>

          <div class="create-comment mb-5">
        <form class="create-comment-form flex gap-3 items-center" action="" autocomplete="off">
          <div class="w-8 h-8 rounded-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D"
              alt=""
            />
            <input type="hidden" name="profileImgUrl" value="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D" />
          </div>
          <div
            class="flex grow rounded-full overflow-hidden bg-gray-50 p-2 items-center"
          >
            <input
            name="comment"
              type="text"
              placeholder="Share comment..."
              class="grow pl-3 focus:outline-none text-base"
            />
            <button class ="pr-2" ><i class="bi bi-send text-xl text-gray-400"></i></button>
          </div>
        </form>
      </div>
        

          <div id='comments-${post.id}' class="flex flex-col justify-between gap-2 comments">
            
          </div>
          <div class="flex gap-2 items-center text-gray-400 justify-end pt-2">
              <i class="bi bi-chevron-down text-tiny"></i>
              <p class="text-base text-sm text-tiny">View more</p>
            </div>
        </div>`;
}

export function commentComponent(comment) {
  return `<div id='comment${comment.id}' class="comment flex flex-col gap-2 rounded-xl p-2 bg-gray-50">
              <div class="flex gap-2 items-center">
                <div class="rounded-full w-5 h-5 overflow-hidden">
                  <img
                    src=${comment.profileImgUrl}
                    alt=""
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="flex flex-col justify-center items-start">
                  <p class="text-tiny text-gray-500 font-semibold">
                    ${comment.user}
                  </p>
                  <p class="text-tiny/1 text-gray-300">${comment.timeStamp}</p>
                </div>
              </div>
              <div>
                <p class="text-gray-500 text-tiny/3">
                  ${comment.comment}
                </p>
              </div>
            </div>`;
}
