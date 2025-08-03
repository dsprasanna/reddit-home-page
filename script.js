function upvote(button) {
  let countSpan = button.nextElementSibling;
  let count = parseInt(countSpan.innerText);
  countSpan.innerText = count + 1;
}

function downvote(button) {
  let countSpan = button.previousElementSibling;
  let count = parseInt(countSpan.innerText);
  countSpan.innerText = count - 1;
}
