/* Parable of the Prodigal Son is found in the Bible in Luke 15:11-32. 
It tells the story of a ${main} and his two sons. 
The younger son asks for his inheritance early, leaves home, and squanders his wealth in reckless living. 
When he finds himself in dire circumstances, he decides to return home and ask for forgiveness. 
The ${main} welcomes him back with open arms, celebrating his return. 
The older son, however, is resentful of the attention and forgiveness given to his younger brother. 
The story highlights themes of repentance, forgiveness, and unconditional love. */

// This is my first porject, merging the most of what i have learned in my first weeks of learning JavaScript.

const narator = "Jesus";
const divine = "God";

const main =  "Father";
let sub1 = "Younger Son";
let sub2 = "Older Son";
let noun = "home";

const storyIntro = `${narator} went on to say, "There was once a man who had two sons. The ${sub1} said to him, 
 ${main}, give me my share of the property now.'
So the man divided his property between them. After a few days the ${sub1} sold his part of the property and left ${noun} with the money.`;

const storyPart2 = `Not long after that, he went to a country far away,
where he wasted his money in reckless living. He spent everything he had.`;

const turningPoint = ` After he had spent everything, a severe famine struck over that country and he was finally left with nothing.
So he went and hired himself out to a citizen of that country, who sent him to his fields to feed pigs.
He longed to fill his stomach with the pods that the pigs were eating, but no one gave him anything.`; 

const storyPart3 = `When he came to his senses, he said, 'How many of my ${main}'s hired servants have food to spare, and here I am starving to death!
I will set out and go back to my ${main} and say to him: ${main}, I have sinned against heaven and against you.
I am no longer worthy to be called your son; make me like one of your hired servants.' 
So he got up and went to his ${main}.`;

const storyPart4 = `But while he was still a long way off, his ${main} saw him and was filled with compassion for him; he ran to his son, threw his arms around him and kissed him. 
The son said to him,  ${main}, I have sinned against heaven and against you. I am no longer worthy to be called your son.' 
But the ${main} said to his servants, 'Quick! Bring the best robe and put it on him. Put a ring on his finger and sandals on his feet. 
Bring the fattened calf and kill it. Let's have a feast and celebrate. 
For this son of mine was dead and is alive again; he was lost and is found.'
 So they began to celebrate.`;

const storyPart5 = `Meanwhile, the ${sub2} was in the field. When he came near the ${noun} and heard music and dancing, he called one of the servants and asked him what was going on. 
'Your brother has come,' he replied, 'and your ${main} has killed the fattened calf because he has him back safe and sound.' 
The ${sub2} became angry and refused to go in. So his ${main} went out and pleaded with him. 
But he answered his ${main}, 'Look! All these years I've been slaving for you and never disobeyed your orders. Yet you never gave me even a young goat so I could celebrate with my friends. 
But when this son of yours who has squandered your property with prostitutes comes home, you kill the fattened calf for him!' 
'My son,' the ${main} said, 'you are always with me, and everything I have is yours. But we had to celebrate and be glad, because this brother of yours was dead and is alive again; he was lost and is found.'`;

const moral =  `A beautiful parable that teaches us about the importance of forgiveness and the unconditional love of a parent. It reminds us that no matter how far we may stray, we can always return to our parents and be welcomed back with open arms. 
It also teaches us about the dangers of jealousy and resentment, as seen in the older son's reaction to his younger brother's return. 
Overall, the parable of the Prodigal Son is a powerful reminder of the importance of love, forgiveness, and compassion in our lives. The father in this story represents the loving and forgiving nature of God.`;
// End of story.

const story = storyIntro + "\n" + storyPart2 + "\n" + turningPoint + "\n" + storyPart3 + "\n" + storyPart4 + "\n" + storyPart5 + "\n" + moral;

console.log(story);

console.log(story.length); // This is the length of the story, which is 3168 characters long.
console.log(story[story.length - 1]); // This is the last character of the story, which is a period.
console.log( );// This is an empty line for better readability.
console.log("The End!");

console.log( );
console.log("-".repeat(50));
