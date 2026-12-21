// Each line holds a lead character, cover, title and five illustrated beats.
const volumes = [
['Dinosaur Valley',0,`
🦕 🥁 Pip’s Big Beat|🥁Pip finds a drum.|🦶One stomp makes it rumble.|🐜Ant whispers, “Too loud!”|🪶Pip tries a feather. Tippy tap.|💃Even Ant can dance to that!
🦖 🌋 The Hiccup Hill|🌋A little hill goes HIC!|🍃Leaves flutter down.|🌼Rex tickles the hill with a flower.|💨Out comes one HUGE sneeze.|🌈A rainbow arches over the quiet hill.
🦕 🧣 The Longest Scarf|❄️Snow tickles Dot’s long neck.|🧶Gran knits a scarf.|🧣It trails all the way home.|🦖A chilly friend steps inside.|💞One scarf keeps two pals warm.
🦖 👣 Muddy Mystery|👣Whose prints cross the mud?|🐥Chick’s feet are too small.|🐘Elephant’s feet are too round.|🦶Rex puts one foot down. It fits!|😂“I’ve been following ME!”
`],
['Baby Days',1,`
👶🏽 🧦 The Missing Sock|🧦Mira has just one sock.|🛏️Is its twin under the bed?|🧸Teddy has bare feet too.|🐱Something striped wiggles on Kitten.|🧦A sock hat! Thank you, Kitten.
👶🏽 🥄 Breakfast Band|🥄Mira taps her spoon.|🥣The bowl sings ting!|🍳The pan sings bong!|👏Dad claps twice. Clap, clap!|🍌Time for a banana break.
👶🏽 📦 Box Boat|📦A big box arrives.|🧸Teddy climbs aboard.|🌊The rug becomes a sea.|🐳A pillow whale swims by.|🛋️Land ahead! Sofa Island!
👶🏽 🪞 Who’s Waving?|🪞A baby looks at Mira.|👋Mira waves. Baby waves!|👅Two little tongues pop out.|🙈Mira hides. Where’s Baby?|💕“There I am!” A kiss for the mirror.
`],
['Sleepy Farm',2,`
🐮 🔔 The Quiet Bell|🔔Clover’s bell goes ding.|🐣The chicks are asleep!|🧦Clover slips a sock over her bell.|🌱Now she can munch in peace.|🌞Morning! Off comes the sock. DING!
🐷 🌙 Puddle Moon|🌙Pig sees a moon in the mud.|💧One hoof makes it wobble.|💦A jump breaks it into bits!|🐸“Wait,” says Frog. They sit still.|🌕The moon floats back together.
🐑 💤 Counting Clouds|☁️Lamb counts one cloud.|☁️Another cloud joins it.|🌬️Wind squishes them together.|🐑Now there’s one big fluffy sheep.|💤Lamb curls up beside Mum.
🐴 🚜 Tractor’s Bed|🚜Little Tractor yawns.|🪺Bird’s nest is too tiny.|🛏️Pony’s bed is too soft.|🏠The barn doors open wide.|🌙Pony hums as the engine sleeps.
`],
['Bubble Bay',null,`
🐠 🫧 Bubble Post|🫧Fin whispers into a bubble.|💨Off goes the message.|🐙Eight arms pass it along.|🐬Dolphin pops it. “Hello!”|💙Back comes a bubble kiss.
🐙 🎈 Eight Arms|🎈Ollie finds a balloon.|🎈Another floats down.|🐚His arms are full of shells!|🦀Crab offers a helping claw.|🎈Two friends lead a parade.
🐳 🎵 Whale’s Tiny Tune|🎵Blue sings a little note.|🫧It slips inside a bubble.|🐟Fish adds a high note.|🦭Seal adds a clap.|🎶The whole bay sings along.
🦀 🏰 Foam Castle|🏖️Crab builds a sand tower.|🌊Whoosh! The sea takes it.|🫧The wave leaves a heap of foam.|🐚Crab adds a shell door.|🏰A castle that tickles!
🐬 🟣 Purple Pop|🔴Dolphin finds a red bubble.|🔵A blue one bobs beside it.|💨She blows them closer.|🟣They join into purple!|🍇Just like a juicy grape.
`],
['Farm Friends',null,`
🐥 🌽 The Tall Corn|🌽Chick wants to see over the corn.|🪨A stone lifts her a little.|🐷Pig gives her a ride.|🐴Pony lifts her even higher.|🌻Hello, sunflower! You’re tall too!
🐰 🥕 Tug Together|🥕Bunny pulls a giant carrot.|🐭Mouse grabs Bunny’s tail.|🐶Pup pulls Mouse. Ready?|💥One, two, three… POP!|🥣Carrot soup for everybody.
🦆 👢 Duck’s Boots|👢Duck tries big red boots.|💧Splish! One fills with rain.|🌱A seed blows inside.|🌷Up grows a tulip.|🦆Duck goes barefoot again.
🐐 🎩 Hat Lunch|🎩Goat spies a tasty hat.|🌿A green leaf sticks out.|🐦“That’s my roof!” chirps Bird.|🍎Bird drops an apple instead.|❤️Goat saves the last bite for Bird.
🐔 🥚 The Round Egg|🥚Hen counts her eggs.|⚪One is very round.|🐣Crack! A chick peeps out.|⚽The round one rolls away.|🥅It’s a ball! Goal!
`],
['Jungle Jumps',null,`
🐘 🚿 Elephant Shower|☀️The jungle feels hot.|💧Ella fills her trunk.|🐒Monkey asks for rain.|🚿Up sprays a cool shower.|🌈A rainbow lands on Monkey.
🐒 🍌 The Banana Phone|🍌“Hello?” calls Mo.|🐦“Hello!” comes a little voice.|🍌Mo puts the banana down.|🦜“Hello!” says Parrot again.|😂The phone has feathers!
🦁 🦋 A Little Roar|🦋A butterfly lands on Leo.|👃Right on his nose!|💨Leo holds in a sneeze.|🌼Butterfly flies to a flower.|🦁Ah… ah… ROAR!
🦒 🪁 Kite Rescue|🪁A kite gets stuck.|🌳The branches are high.|🐭Mouse reaches on tiptoe.|🦒Gigi bends the branch down.|💨Mouse’s kite flies free!
🐯 🍉 Stripe Party|🍉Tiger sees green stripes.|🦓Zebra wears black stripes.|🐝Bee brings yellow stripes.|🐘Elephant has none.|🎨Mud stripes for everyone!
`],
['Little Garden',null,`
🐌 🍓 Slow Picnic|🍓Snail sets off for a picnic.|🍂A leaf blocks the path.|🐜Ant helps lift one end.|🍃They spread it on the grass.|🍓A picnic blanket! Lunch right here.
🐝 🌻 Where Is Yellow?|🌹Bee finds a red rose.|🪻Purple flowers sway.|🌷A pink tulip nods.|🌻There’s the yellow sunflower!|🍯A sip of sunshine turns into honey.
🐛 🦋 The Leaf Bed|🍃Pip eats half a leaf.|🌿He eats the other half too.|🟢He rests in a little green case.|☀️Many sunny days go by.|🦋Two bright wings open wide.
🐞 ☔ Tiny Umbrella|💧Plop! Rain hits a tiny spot.|🍄Ladybird hides under a mushroom.|🐜Ant squeezes in.|🐌Snail brings his house too.|☀️Out comes the sun. Room to run!
🐸 🌱 The Jumping Seed|🌱A seed jumps past Frog.|💨Frog jumps after it.|🕳️It drops into a hole.|🌧️Rain pats the ground.|🌼Days later, up jumps a flower!
`],
['On the Go',null,`
🐶 🚂 Puppy Express|🚂Pup drives the little train.|🐮Cow climbs aboard. Moo!|🐷Pig gets on. Oink!|🚇Into the tunnel. Who’s there?|🌞Moo, oink, woof! All out!
🐱 🚒 Kitten’s Ladder|🚒Cat rolls out a ladder.|🌳Something mews in a tree.|🐈A kitten peeks down.|🪜Step by step, down she comes.|🥛Warm milk after a big climb.
🐻 🚌 Bear’s Bus|🚌Bear stops at the pond.|🦆One duck waddles on.|🐥Five little peeps follow.|💦Where would they like to go?|🏖️To the beach for a bigger splash!
🐧 ✈️ Up in the Air|🐦Pip watches birds fly.|✈️Today he has wings too.|☁️The plane climbs above the clouds.|🏔️The mountains look tiny.|👋Hello, Adhvika! We’re flying!
🐹 🚲 The Little Wheel|🚲Hamster wants a bike.|🛞The wheels are too big.|🧵Mouse finds two empty spools.|🛠️Tap, twist, spin!|🚲Two tiny wheels roll home.
`],
['Rainbow Kitchen',null,`
🐻 🥞 Pancake Moon|🥞Bear flips a pancake.|🌙It looks like a round moon.|🍌Banana makes a smile.|🫐Two berries make eyes.|😋One bite makes a crescent!
🐭 🧀 Cheese Windows|🧀Mouse finds a hole in her cheese.|👁️She peeks through.|🐱A big eye peeks back!|🧀Mouse slides to the next hole.|😺Peekaboo! Cat found her again.
🐼 🍨 Snow Sundae|❄️Panda dreams of a snowy treat.|🍌Dad freezes a banana.|🥣Mash, mash, mash!|🍒A cherry goes on top.|🍨A snowy mountain in a bowl.
🐰 🍕 Round and Round|🟡Bunny rolls a dough ball.|🫓Pat it flat!|🍅Spread red sauce in circles.|🧀Sprinkle little cheese stars.|🍕Dad bakes it. Triangles for tea!
🐵 🥭 Mango Surprise|🥭Mo wants one last mango.|🧺The basket is empty.|👃Sniff! Something smells sweet.|🥤Mum has blended the fruit.|💛Two mango drinks to share.
`],
['Starry Skies',null,`
🦕 🚀 Rocket Boots|👢Dot puts on silver boots.|🚀Three, two, one… zoom!|🪐She slides around a ring.|🌎Home looks like a marble.|🛏️Boing! Back on her bed.
🐰 ⭐ Star Pocket|⭐A star falls into Bunny’s pocket.|💡Her pocket glows.|🦔Hedgehog has lost the path.|🏡Bunny lights the way home.|🌠Star zips back to the sky.
🦉 🌙 Moon Swing|🌙Owl sees a silver swing.|🌳He flies past the treetops.|☁️A cloud hides the moon.|🌬️Owl fans it away.|🌙Back and forth till morning.
🐻 ⛺ Tent of Lights|⛺Bear sleeps outside tonight.|🔦His torch goes out.|✨One tiny light blinks.|🌟Ten more blink back.|💤Fireflies keep watch all night.
👶🏽 💫 Adhvika’s Wish|🌠Adhvika sees a shooting star.|🙏She whispers a wish.|🥚A little egg appears.|🦕Out pops a sleepy dinosaur.|💕A bedtime friend, just as she wished.
`]]
const cues={
'🥁':'Pat your knees. Boom, boom!','🦶':'Stomp one foot!','🐜':'Can you whisper?','🪶':'Tickle your palm.','💃':'Wiggle to the beat!',
'🐮':'Can you moo?','🐷':'Wiggle your nose.','🐴':'Clip, clop! Pat your knees.','🐥':'Peep, peep!','🐔':'Flap your little wings.','🐑':'Baa like a lamb.','🐶':'Woof, woof!','🐱':'Can you purr?','🐘':'Swing your arm like a trunk.','🐒':'Make a monkey face!','🐦':'Can you chirp?','🦆':'Quack along!','🐸':'Hop with your fingers.','🐰':'Show me bunny ears.','🦕':'Stretch your neck up high.','🦁':'Give a tiny roar!',
'💨':'Blow a big puff of air!','🌈':'Find the red stripe.','🌙':'Trace the moon with a finger.','🌟':'Twinkle your fingers.','⭐':'Make the star spin!','☁':'Puff out your cheeks.','🌬':'Whoosh like the wind.','🫧':'Blow a bubble kiss.','💤':'Pretend to snore.','💦':'Splash with your hands!','🌊':'Make waves with your arm.','🌼':'Sniff the flower.','🌻':'Reach up tall!','🌷':'Can you smell it?',
'🍌':'Pretend to peel it.','🍎':'Crunch, crunch!','🥣':'Stir in a circle.','🥄':'Tap two fingers together.','🍓':'Find the little seeds.','🥕':'Pull, pull, pull!','👃':'Touch your own nose.','👋':'Wave hello!','❤️':'Give yourself a hug.','💕':'Blow a kiss.','👣':'Walk two fingers across your knee.','👢':'Where are your toes?',
'🚂':'Choo choo!','🚜':'Make an engine sound.','✈':'Stretch out your wings.','🚀':'Count down from three!','🚌':'Beep, beep!','🚲':'Roll your hands around.','🦋':'Flutter your fingers.','🎵':'Hum a little tune.','🔔':'Ding, ding!'
}
