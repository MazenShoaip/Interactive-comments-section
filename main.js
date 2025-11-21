let comments = document.querySelector(".comments");
let confirmDelete = document.querySelector(".confirm");

let data;
await fetch("data.json")
	.then((r) => r.json())
	.then((r) => (data = r))
	.catch((e) => console.log(e));

function create(classes = "", type = "div") {
	let created = document.createElement(type);
	if (classes !== "") created.classList.add(...classes.split(" "));
	return created;
}

function createComment(
	userName,
	commentContent,
	image,
	createdAt,
	scoreCount = 0,
	replied = false
) {
	let usercomment = create("usercomment");
	if (data.currentUser.username === userName)
		usercomment.classList.add("currentuser");
	if (replied) usercomment.classList.add("replied");
	let comment = create("comment");

	let container = create("container");
	let upvote = create("upvote");
	let voteUp = create("vote up");
	let count = create("count");
	count.innerText = scoreCount;
	let voteDown = create("vote down");
	let upvoted = 0;
	voteUp.textContent = "+";
	voteDown.textContent = "-";
	voteUp.addEventListener("click", () => {
		let s = +count.innerText;
		if (upvoted == 1) {
			upvoted = 0;
			voteUp.classList.remove("voted");
			s--;
		} else if (upvoted == 0) {
			upvoted = 1;
			voteUp.classList.add("voted");
			s++;
		} else if (upvoted == -1) {
			upvoted = 1;
			voteUp.classList.add("voted");
			voteDown.classList.remove("voted");
			s += 2;
		}
		count.innerText = s;
	});
	voteDown.addEventListener("click", () => {
		let s = +count.innerText;
		if (upvoted == 1) {
			voteUp.classList.remove("voted");
			voteDown.classList.add("voted");

			upvoted = -1;
			s -= 2;
		} else if (upvoted == 0) {
			voteDown.classList.add("voted");
			upvoted = -1;
			s--;
		} else if (upvoted == -1) {
			voteDown.classList.remove("voted");
			upvoted = 0;
			s += 1;
		}
		count.innerText = s;
	});
	upvote.append(voteUp);
	upvote.append(count);
	upvote.append(voteDown);
	let options = create("options");
	options.append(upvote);
	let content = create("content");
	let top = create("top");
	let user = create("user");
	let img = document.createElement("img");
	img.src = image;
	let username = create("username");
	username.innerText = userName;
	let date = create("date");
	date.innerText = createdAt;
	user.append(img);
	user.append(username);
	if (data.currentUser.username === userName) {
		let you = create("you");
		you.innerText = "You";
		user.append(you);
	}
	user.append(date);
	top.append(user);
	let reply = create("reply");
	let replyIcon = create("icon");
	reply.append(replyIcon);
	let span = document.createElement("span");
	span.innerText = "Reply";
	reply.append(span);
	reply.onclick = () => replyOn(usercomment);
	let oreply = reply.cloneNode(true);
	oreply.onclick = () => replyOn(usercomment);
	options.append(oreply);
	top.append(reply);
	let settings = create("settings");
	let deleteComment = create();
	let settingsIcon = create("icon");
	let settingsSpan = document.createElement("span");
	settingsSpan.innerText = "Delete";
	deleteComment.append(settingsIcon);
	deleteComment.append(settingsSpan);
	let edit = deleteComment.cloneNode(true);
	deleteComment.classList.add("delete");
	deleteComment.addEventListener("click", () => {
		confirmDelete.style.display = "flex";
		confirmDelete.querySelector(".yes").addEventListener(
			"click",
			() => {
				usercomment.remove();
				confirmDelete.style.display = "none";
			},
			{ once: true }
		);
	});
	let textarea = null;
	let change = null;
	edit.classList.add("edit");
	edit.querySelector("span").innerText = "Edit";
	edit.addEventListener("click", () => {
		if (textarea !== null) textarea.remove();
		if (change !== null) change.remove();
		usercomment.querySelector(".text").style.display = "none";
		textarea = document.createElement("textarea");
		textarea.textContent = usercomment.querySelector(".text .commenttext").textContent;
		usercomment.querySelector(".content").append(textarea);
		change = document.createElement("span");
		change.innerText = "Update";
		change.style.marginLeft = "auto";
		change.classList.add("button");
		change.addEventListener("click", () => {
			let before = usercomment.querySelector(".text");
			before.querySelector(".commenttext").textContent = textarea.value;
			before.style.display = "block";
			textarea.remove();
			change.remove();
		});
		usercomment.querySelector(".content").append(change);
	});
	settings.append(deleteComment);
	settings.append(edit);
	let osettings = settings.cloneNode(true);
	osettings.querySelector(".delete").addEventListener("click", () => {
		confirmDelete.style.display = "flex";
		confirmDelete.querySelector(".yes").addEventListener(
			"click",
			() => {
				usercomment.remove();
				confirmDelete.style.display = "none";
			},
			{ once: true }
		);
	});
	osettings.querySelector(".edit").addEventListener("click", () => {
		if (textarea !== null) textarea.remove();
		if (change !== null) change.remove();
		usercomment.querySelector(".text").style.display = "none";
		textarea = document.createElement("textarea");
		textarea.innerText = usercomment.querySelector(".text").textContent;
		usercomment.querySelector(".content").append(textarea);
		change = document.createElement("span");
		change.innerText = "Update";
		change.style.marginLeft = "auto";
		change.classList.add("button");
		change.addEventListener("click", () => {
			let before = usercomment.querySelector(".text");
			before.innerText = textarea.value;
			before.style.display = "block";
			textarea.remove();
			change.remove();
		});
		usercomment.querySelector(".content").append(change);
	});
	options.append(osettings);
	container.append(options);
	top.append(settings);
	content.append(top);
	let text = document.createElement("div");
	text.classList.add("text");
	if (replied) {
		let mention = document.createElement("span");
		mention.classList.add("mention");
		text.append(mention);
	}
	let spantext = create('commenttext', "span");
	spantext.textContent = commentContent;
	text.append(spantext);

	content.append(text);
	container.append(content);
	comment.append(container);
	let replies = document.createElement("div");
	replies.classList.add("replies");
	usercomment.append(comment);
	usercomment.append(replies);
	if (!replied) comments.append(usercomment);
	return usercomment;
}
confirmDelete.querySelector(".no").addEventListener("click", () => {
	confirmDelete.style.display = "none";
});
for (let c of data["comments"]) {
	let usercomment = createComment(
		c["user"]["username"],
		c["content"],
		c["user"]["image"]["png"],
		c["createdAt"],
		c.score
	);
	let replies = usercomment.querySelector(".replies");
	for (let reply of c.replies) {
		let newreply = createComment(
			reply["user"]["username"],
			reply["content"],
			reply["user"]["image"]["png"],
			reply["createdAt"],
			reply.score,
			true
		);
		newreply.querySelector(".mention").textContent =
			"@" + c.user.username + " ";
		replies.append(newreply);
	}
}
document.querySelectorAll(".send img").forEach((e) => {
	e.src = data.currentUser.image.png;
});
document.querySelectorAll(".makecomment").forEach((e) => {
	e.addEventListener("submit", (event) => {
		event.preventDefault();
		let commentContent = event.target.querySelector("textarea");
		createComment(
			data.currentUser.username,
			commentContent.value,
			data.currentUser.image.png,
			"Now"
		);
		commentContent.value = "";
	});
});
let replyTo = null;
function replyOn(node) {
	if (replyTo !== null) replyTo.remove();
	replyTo = document.querySelector(".send").cloneNode(true);
	replyTo.querySelector("input").value = "Reply";
	replyTo.style.margin = 0;
	replyTo.style.maxWidth = "none";
	let sendcomment = (event) => {
		event.preventDefault();
		let commentContent = event.target.querySelector("textarea");
		let newreply = createComment(
			data.currentUser.username,
			commentContent.value,
			data.currentUser.image.png,
			"Now",
			0,
			true
		);
		newreply.querySelector(".mention").textContent =
			"@" + node.querySelector(".username").textContent + " ";
		node.querySelector(".replies").append(newreply);
		replyTo.remove();
	};
	replyTo.addEventListener("submit", sendcomment);
	node.append(replyTo);
}
