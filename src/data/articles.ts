import type { Article } from "./types";

export const articles: readonly Article[] = [
  {
    slug: "some-books-are-to-be-chewed",
    title: "Some Books Are to Be Chewed",
    shelf: "essays",
    date: "2026-12-07",
    summary:
      "On eating books, from the prophet Ezekiel to Francis Bacon, and on why this site is named after a girl who should have been given a longer lunch.",
    votes: 0,
    writingSample: true,
    body: [
      "People have been eating books for a long time. In the third chapter of Ezekiel a voice hands the prophet a scroll and tells him to swallow it. He does, and reports that it was as sweet as honey. He does not say how long it took him, or whether he was asked to share.",
      "By 1625 Francis Bacon had drawn up a menu. “Some books are to be tasted, others to be swallowed, and some few to be chewed and digested,” he writes in “Of Studies”, and it is usually quoted as if it were a compliment to the third kind. I think it is a defence of all three. Bacon was a busy man. He knew that a person who chews everything will be at the table until midnight and will have read eleven books.",
      "Still, it is the chewing I want to stand up for. We are very good now at tasting. We taste on trains. We have read the first forty pages of nearly everything. What we have lost the habit of is the second go: the page read again, not because we missed something, but because we didn’t.",
      "Here is the test I use. When you have finished a book, close it and say what it is about. If you find yourself telling the plot, you have swallowed it. If you find yourself arguing, you have chewed.",
      "And Ophelia? In *Hamlet* everybody hands her texts. Her father takes her letters. The prince tells her what she is. When she is wanted as bait she is given a book and told to stand still and look as if she is reading it: “Read on this book,” says Polonius, so that the show of it will explain why she is alone. It is a prop. Nobody in Denmark asks what it was called, or whether she liked it.",
      "I have always wanted to know. So this is a site where she gets to keep the book, and sit down with it, and finish it, and have opinions with her mouth full.",
    ],
    marginNotes: [
      {
        paragraph: 4,
        author: "Ophelia",
        quote: "Read on this book",
        body: "Act 3, scene 1, just before “To be, or not to be”. She is on stage, or near it, with that book the whole time.",
      },
    ],
  },
  {
    slug: "how-to-read-a-soliloquy",
    title: "How to Read a Soliloquy Without Panicking",
    shelf: "essays",
    date: "2026-11-09",
    summary:
      "Five things to do with a page of Shakespeare before you look anything up. Written for students, and for anybody who was once made to read one aloud in class.",
    votes: 0,
    writingSample: true,
    body: [
      "The trouble with a soliloquy is that it arrives looking like a wall. Thirty lines, no stage directions, one person. Students tend to do one of two things with it: they translate it word by word until it is dead, or they say that it shows his inner conflict and hope I will move on. Here is what I would do instead.",
      "First, find the full stops. Not the line endings, the full stops. Read from one to the next in an ordinary voice. Most of what people call difficult in Shakespeare is a long sentence with its verb late, and it gets easier the moment you stop pausing at the right-hand edge of the page.",
      "Second, ask what the speaker wants by the end that they did not have at the start. Macbeth, looking at a dagger that is not there, begins with a question and ends with a decision. Something has been argued out. Your job is to find the line where it tips.",
      "Third, look for the word that comes back. Repetition is where a mind is stuck. When you find it, resist the urge to call it emphasis. Ask what the word means the first time, and whether it still means that the third time.",
      "Fourth, notice the shortest sentence. In thirty lines of great rolling clauses there is nearly always one that is four or five words long, and it is nearly always true.",
      "Only now, fifth, look things up. You will have a list of six words, not sixty, and you will care about the answers, because you will already have a theory that one of them might spoil.",
      "None of this needs a gift. It needs a pencil and about twenty minutes. I have watched people who “can’t do Shakespeare” do all five steps and then get into a proper argument about the fourth, which is the moment when I stop teaching and start enjoying myself.",
    ],
    marginNotes: [
      {
        paragraph: 2,
        author: "Ophelia",
        body: "Try it on “Is this a dagger which I see before me” (Macbeth, act 2, scene 1). I would put the tipping point at “I go, and it is done”, but argue with me.",
      },
    ],
  },
  {
    slug: "wear-your-rue",
    title: "Wear Your Rue with a Difference",
    shelf: "essays",
    date: "2026-10-12",
    summary:
      "Ophelia’s flowers are usually played as a symptom. Read the list again: she may be the only person at court who is saying exactly what she means.",
    votes: 0,
    writingSample: true,
    body: [
      "In the fourth act of *Hamlet* a young woman walks into a room full of powerful people and hands out flowers. It is generally staged as the saddest thing in the play. I would like to suggest that it is also the rudest.",
      "Take the list slowly. “There’s rosemary, that’s for remembrance,” she says, and then, “there is pansies, that’s for thoughts.” So far it is a pretty lesson, and her brother calls it one. But then the glosses stop. “There’s fennel for you, and columbines.” No explanation. “There’s a daisy.” Nothing. She has taught the room how the code works, and now she lets them do the reading.",
      "An audience in 1601 had a fair idea what they were reading. Fennel was a byword for flattery. Columbines had an awkward reputation, thanks to the horns on the flower, for unfaithfulness in marriage. Editors have argued for centuries over who receives which, since the early texts do not say, but there are only so many people on the stage, and two of them are a king who flatters and a queen who has remarried rather fast.",
      "Then the rue. “There’s rue for you, and here’s some for me.” Rue is regret, and she shares it with somebody, one for you and one for me, before adding the line I have named this essay after: that it must be worn with a difference. In heraldry a *difference* is the small mark that tells one branch of a family from another. We have the same flower, she says. We do not have the same reasons.",
      "Everyone in the scene treats her as someone to be pitied, and they are not wrong. But pity is a way of not listening. Laertes finds a *document in madness*, a lesson in it, and does not ask what the lesson is. The court has spent four acts spying behind curtains to learn what people really think. Here somebody tells them to their faces, with visual aids, and they remark on how sad it is.",
      "That is why the shelves on this site are named for her flowers. Rosemary for the classics, pansies for the essays, rue for modern drama, which has always known about regret. She handed out a filing system. The least I can do is use it.",
    ],
    marginNotes: [
      {
        paragraph: 2,
        author: "Ophelia",
        body: "Most modern editions discuss who gets which flower in the notes. It is worth casting it yourself before you read theirs.",
      },
      {
        paragraph: 4,
        author: "Ophelia",
        body: "“A document in madness: thoughts and remembrance fitted.” Document here keeps its older sense, a piece of teaching.",
      },
    ],
  },
];
