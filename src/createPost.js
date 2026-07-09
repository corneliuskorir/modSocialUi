export function createPostComponent() {
  return ` <div class="creat-post grow w-96 p-2 bg-white rounded-2xl">
        <div class="flex gap-3">
          <div class="w-10 h-10 rounded-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D"
              alt=""
            />
          </div>
          <div class="grow flex flex-col gap-3 justify-center">
            <div
              class="flex rounded-full overflow-hidden bg-gray-100 p-2 items-center"
            >
              <input
                type="text"
                placeholder="Share something..."
                class="grow pl-3 focus:outline-none text-base"
              />
              <i class="bi bi-emoji-smile text-xl text-gray-400"></i>
            </div>

            <div
              class="flex gap-3 justify-start items-center font-semibold text-sm text-gray-400"
            >
              <div class="flex gap-2 items-center text-sm">
                <i class="bi bi-image"></i>
                <p>Image</p>
              </div>
              <div class="flex gap-2 items-center text-sm">
                <i class="bi bi-camera-video"></i>
                <p>Video</p>
              </div>
              <div class="flex gap-2 items-center text-sm">
                <i class="bi bi-bar-chart"></i>
                <p>Poll</p>
              </div>
              <div
                class="grow flex gap-2 items-center text-sm justify-end hover:text-orange-400"
              >
                <i class="bi bi-globe-americas"></i>
                <p>Public</p>
                <i class="bi bi-chevron-down"></i>
              </div>
            </div>
          </div>
        </div>
      </div>`;
}
