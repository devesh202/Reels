const reels = [
  {
    username: "user1",
    isMuted: true,
    likeCount: 1050,
    isLiked: false,
    commentCount: 50,
    caption: "Loving the vibe of this reel!",
    video: "vid1.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/1.jpg",
    shareCount: 200,
    isFollowed: true,
  },
  {
    username: "user2",
    likeCount: 500,
    isLiked: false,
    commentCount: 20,
    caption: "Just having fun with this!",
    video: "vid2.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/1.jpg",
    shareCount: 100,
    isFollowed: false,
  },
  {
    username: "user3",
    likeCount: 3450,
    isLiked: false,
    commentCount: 120,
    caption: "This was a blast to create!",
    video: "vid3.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/2.jpg",
    shareCount: 350,
    isFollowed: true,
  },
  {
    username: "user4",
    likeCount: 280,
    isLiked: false,
    commentCount: 10,
    caption: "A little creativity goes a long way.",
    video: "vid4.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/2.jpg",
    shareCount: 50,
    isFollowed: false,
  },
  {
    username: "user5",
    likeCount: 6200,
    isLiked: true,
    commentCount: 300,
    caption: "Exploring new horizons with this one!",
    video: "",
    userprofile: "https://randomuser.me/api/portraits/men/3.jpg",
    shareCount: 500,
    isFollowed: true,
  },
  {
    username: "user6",
    likeCount: 1800,
    isLiked: true,
    commentCount: 75,
    caption: "Adventure time!",
    video: "",
    userprofile: "https://randomuser.me/api/portraits/women/3.jpg",
    shareCount: 220,
    isFollowed: true,
  },
  {
    username: "user7",
    likeCount: 930,
    isLiked: false,
    commentCount: 40,
    caption: "Just another day, another reel.",
    video: "",
    userprofile: "https://randomuser.me/api/portraits/men/4.jpg",
    shareCount: 150,
    isFollowed: false,
  },
  {
    username: "user8",
    likeCount: 1520,
    isLiked: true,
    commentCount: 65,
    caption: "Life is better when you're dancing.",
    video: "",
    userprofile: "https://randomuser.me/api/portraits/women/4.jpg",
    shareCount: 180,
    isFollowed: true,
  },
  {
    username: "user9",
    likeCount: 430,
    isLiked: false,
    commentCount: 15,
    caption: "Just chilling, enjoying the moment.",
    video: "",
    userprofile: "https://randomuser.me/api/portraits/men/5.jpg",
    shareCount: 80,
    isFollowed: false,
  },
  {
    username: "user10",
    likeCount: 5500,
    isLiked: true,
    commentCount: 150,
    caption: "Creating content every day!",
    video: "",
    userprofile: "https://randomuser.me/api/portraits/women/5.jpg",
    shareCount: 600,
    isFollowed: true,
  },
];

var allReels = document.querySelector(".all-reels");
function addReels() {
  var sum = "";
  reels.forEach((reel, idx) => {
    sum += `<div class="reel">
                    <video autoplay loop ${reel.isMuted ? "muted" : ""}  src="${reel.video}"></video>
                    <div class="mute" id=${idx}>
                ${reel.isMuted ? '<i class="ri-volume-mute-fill"></i>' : '<i class="ri-volume-up-fill"></i>'}
            </div>
                    <div class="bottom">
                        <div class="user">
                            <img src="${reel.userprofile}" alt="">
                            <h4>${reel.username}</h4>
                            <button id=${idx} class="follow">${
      reel.isFollowed ? "Unfollow" : "Follow"
    }</button>
                        </div>
                        <h3>${reel.caption}</ h3>
                    </div>
                    <div class="right">
                        <div id=${idx} class="like">
                            <h4 class="like-icon icon">${
                              reel.isLiked
                                ? '<i class="love ri-heart-3-fill"></i>'
                                : '<i class="ri-heart-3-line"></i>'
                            }</i><h4>
                            <h6>${reel.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon icon"><i class="ri-message-3-fill"></i></h4>
                            <h6>${reel.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon icon"><i class="ri-share-line"></i></h4>
                            <h6>${reel.shareCount}</h6>
                        </div>

                        <div class="menu">
                            <h4 class="menu-icon icon"><i class="ri-more-2-fill"></i></h4>
                        </div>
                    </div>
                </div>`;
  });

  allReels.innerHTML = sum;
}

addReels();

allReels.addEventListener("click", function (e) {
    console.log(e.target.className)
  if (e.target.className == "like") {
    if (!reels[e.target.id].isLiked) {
      reels[e.target.id].isLiked = true;
      reels[e.target.id].likeCount++;
    } else {
      reels[e.target.id].isLiked = false;
      reels[e.target.id].likeCount--;
    }
  }

  if (e.target.className == "follow") {
    if (!reels[e.target.id].isFollowed) reels[e.target.id].isFollowed = true;
    else reels[e.target.id].isFollowed = false;
  }

  if(e.target.className == "mute"){
    if(!reels[e.target.id].isMuted){
        reels[e.target.id].isMuted = true;
    }
    else{
        reels[e.target.id].isMuted = false;
    }
  }
  addReels();
});
