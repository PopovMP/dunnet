"use strict";
(() => {
  // src/data/content/messages.json
  var messages_default = {
    cannotGo: "You can't go that way.",
    unknownDirection: "I don't recognize that direction.",
    unknownCommand: "I don't understand that. Choose an available action or Help for guidance.",
    nothingHere: "You don't see that here.",
    emptyInventory: "You are carrying nothing.",
    mustSupplyObject: "You must supply an object.",
    nothingToTake: "Nothing to take.",
    unknownObject: "I don't know what that is.",
    cannotTake: "You cannot take that.",
    taken: "You take the {item}.",
    dropped: "You drop the {item}.",
    onboarding:
      "Explore by clicking roads, and examine or manage underlined room and inventory items. Recover treasures, deliver them to scoring places, and use the minimap to track where you have been.",
    locationHint: "Roads and underlined items are clickable.",
    locationHintPrompt: "Choose a prompt option below to continue.",
    locationHintMode: "Use the available computer commands below.",
    locationHintEnded: "The game has ended. Choose Restart to play again.",
    firstVisit: "New location discovered and added to your minimap.",
    notCarrying: "You don't have that.",
    loadTooHeavy: "Your load would be too heavy.",
    pitchDark: "It is pitch dark. You are likely to be eaten by a grue.",
    deathByGrue: "You trip over a grue, fall into a pit, and break every bone in your body. You are dead.",
    noShovel: "You have nothing with which to dig.",
    nothingToDig: "Digging here reveals nothing.",
    digSuccess: "I think you found something.",
    nothingForBear: "You have nothing with which to feed it.",
    cannotFeed: "You cannot feed that.",
    bearTakesFood: "The bear takes the food and runs away with it. He left something behind.",
    shakeNoEffect: "Shaking that seems to have no effect.",
    cannotShake: "You cannot shake that.",
    deathByCoconut: "A coconut falls from the palm and lands on your head. You are dead.",
    deathByBear: "The bear is very annoyed by your attempt to pass. You are dead.",
    dead: "You are dead. Choose Restart to try again.",
    restart: "You begin again at the dead end.",
    gateLocked: "You don't have a key that can open this gate.",
    gateOpened: "The brass key unlocks the gate. Choose that same direction again to step through.",
    gateOpenDescription: "The brass key has unlocked the building gate.",
    buildingGateDescription: "It is a locked gate leading into the old building. A brass key would open it.",
    museumGateDescription:
      "It is a large metal gate guarding the Museum of Natural History. A sign says it opens only for the tour bus.",
    meadowDoorLocked: "The north door needs the upgraded brass key.",
    computerStopped: "The panel lights are steady and motionless.",
    computerRunning: "The panel lights are flashing in a seemingly organized pattern.",
    computerRunningExamination: "The VAX is running now. Its panel lights flash in an organized pattern.",
    computerRepaired:
      "As you put the CPU board in the computer, it immediately springs to life. The lights start flashing, and the fans start up.",
    computerHasNoCpu: "You type on the keyboard, but your characters do not echo.",
    gammaComputerExamination:
      "It is an IBM 3090/600s mainframe. An ethernet cable runs from one of its units up through the ceiling.",
    endgameComputerExamination:
      "It is a computer larger than any you have ever seen. A sign on the machine reads: This machine's name is 'endgame'. There is no console here on which you could type.",
    nothingToTypeOn: "There is nothing here on which you could type.",
    cannotTurn: "You can't turn that.",
    turnDirectionRequired: "You must indicate clockwise or counterclockwise.",
    dialAtMinimum: "The dial will not turn farther in that direction.",
    saunaNormal: "It is normal room temperature in here.",
    saunaLukewarmDescription: "It is lukewarm in here.",
    saunaHotDescription: "It is comfortably hot in here.",
    saunaVeryHotDescription: "It is refreshingly hot in here.",
    saunaBurning: "Flames surround you.",
    saunaReturnedToNormal: "The temperature has returned to normal room temperature.",
    saunaLukewarm: "It is now lukewarm in here. You are perspiring.",
    saunaHot: "It is pretty hot in here. It is still very comfortable.",
    saunaVeryHot: "It is now very hot. There is something very refreshing about this.",
    deathBySauna: "As the dial clicks into place, you immediately burst into flames. You are dead.",
    foodEaten: "That tasted horrible.",
    deathByChoking: "You force it down your throat and start choking. You are dead.",
    putIndirectRequired: "You must supply an indirect object.",
    unknownIndirectObject: "I don't know what that indirect object is.",
    indirectObjectMissing: "That indirect object is not here.",
    cannotCombine: "I don't know how to combine those objects. Perhaps you should just try dropping it.",
    mazeLoop: "You pass through another twist in the maze and find yourself in the same place.",
    mazeButtonPressed:
      "As you press the button, you notice a passageway open, but when you release it, the passage closes.",
    mazePassageOpened: "The weight holds the button down. A passageway remains open.",
    cannotPress: "You cannot press that.",
    noWater: "I see no water.",
    deathByDrowning: "You dive into the cold water. You never learned how to swim, and you drown.",
    caveCollapse: "As you enter the room, rocks crash down and block the entrance behind you.",
    healthClubExplosion: "Flames burst from the windows as you leave. The building explodes and you are killed.",
    rmsMelted: "The wax on the statuette melts away, leaving a beautiful diamond.",
    floppyMelted: "The floppy disk bursts into flames and disintegrates.",
    treasureDeposited: "You hear it slide down the chute and off into the distance.",
    treasureDisposed: "The garbage disposal grinds it up and it is gone.",
    treasureMailed: "You drop it into the express mail chute.",
    cannotSleepHere: "You try to sleep while standing up here, but cannot do it.",
    caveDream:
      "You dream of workers digging caves in the humid heat. You see yourself digging a hole in a bare room with a horseshoe-shaped boulder, burying a treasure, and filling the hole with dirt again.",
    cannotUrinateHere: "You cannot do that here.",
    noUrinationNeeded: "I am afraid you do not have to go now.",
    urinationComplete: "That was refreshing.",
    nothingToFlush: "I see nothing to flush.",
    flushed: "Whoooosh!",
    scoreResetByUrine: "The scoring room has been tainted. Your regular score is now zero.",
    objectInUrinal: "You hear it plop into the water below.",
    holeRevealedDescription: "There is a hole in the floor here.",
    towelRevealsHole: "Taking the towel reveals a hole in the floor.",
    towelBlocksHole: "The towel is covering the passage in the floor.",
    urinalContentsPrefix: "The urinal contains: ",
    softGroundDug: "The soft ground has already been dug up.",
    combinationPrompt: "The west door requires a three-digit combination. Enter it with the button prompt.",
    invalidCombinationDigit: "That is not a combination digit.",
    combinationIncomplete: "Enter all three digits first.",
    incorrectCombination: "Sorry, that combination is incorrect.",
    combinationOpened: "The combination opens the west door.",
    combinationCancelled: "You step away from the locked door.",
    promptActionRequired: "Complete or cancel the current prompt first.",
    noAxe: "You have nothing with which to break things.",
    deathByAxe: "You swing the axe, miss the target, and cut off your hand. You bleed to death.",
    cableBroken: "The ethernet cable snaps. Everything blurs, and you are thrown back to the VAX computer.",
    objectBroken: "The axe breaks it into many pieces.",
    axeShattered: "Your axe shatters into a million pieces.",
    keyUpgraded:
      "As you drop the key in the box, the box begins to shake, then explodes with a bang and vanishes. The upgraded key has appeared back in the computer room.",
    cannotUpgradeWithObject: "You cannot put that in the key box.",
    unixLogin: "UNIX System V, Release 2.2 (pokey). Choose the login name.",
    unixWelcome:
      "Welcome to Unix. The filesystem is getting full, and the TCP/IP link to Gamma is a little flaky. This version of FTP can only send files from your home directory, and it deletes them after they are sent. A restricted Bourne shell is in use.",
    unixPrompt: "The Unix command panel is ready.",
    unixExit: "You step back from the console.",
    loginCancelled: "Login cancelled.",
    loginIncorrect: "Login incorrect.",
    unixHelp: "Choose ls, pwd, cd, cat, uncompress, ftp, rlogin, help, or exit.",
    noSuchDirectory: "No such directory.",
    fileNotFound: "File not found.",
    asciiFilesOnly: "Ascii files only.",
    uncompressFailed: "Uncompress command failed.",
    paperRecovered: "The paper file expands and a readable slip of paper appears in your inventory.",
    paperAscii: "The paper says to remember the word: worms.",
    hostNotResponding: "Host not responding.",
    ftpGreeting: "Connected to gamma. FTP version 0.9 is ready. Choose an FTP user name.",
    ftpToukmondDenied: "toukmond FTP access is not allowed.",
    ftpLoginFailed: "Login failed.",
    ftpConnected: "Guest login okay. User access restrictions apply.",
    ftpExit: "FTP connection closed.",
    ftpBinary: "Type set to binary.",
    ftpAscii: "Type set to ascii.",
    ftpHelp: "Choose a transfer type, send an item or command, request help, or quit.",
    transferComplete: "Transfer complete.",
    ftpCommandNotFound: "No such command. Try help.",
    unixCommandNotFound: "Command not found.",
    commandTransferred: "That command has been transferred and is no longer available.",
    rloginPrompt: "Choose the Gamma password.",
    rloginGamma:
      "You begin to feel strange for a moment, and you lose your items. When you recover, you are standing in the receiving room.",
    pcRejectsObject: "The PC has no slot for that object.",
    floppyInserted: "The floppy disk clicks into the drive.",
    jarItemAdded: "It drops into the jar with a clink.",
    jarContentsSpilled: "The jar's contents spill out onto the ground.",
    operationNotApplicable: "That operation is not applicable here.",
    pcNoDisk: "Boot sector not found. Insert a floppy disk before resetting the PC.",
    dosBoot: "The PC boots into DOS with the time prompt handled automatically.",
    dosDirectory:
      "Volume in drive A is FOO\nVolume Serial Number is 1A16-08C9\nDirectory of A:\\\n\nCOMMAND COM     47845 04-09-91   2:00a\nFOO TXT            40 01-20-93   1:01a\n        2 file(s)      47885 bytes\n                     1065280 bytes free",
    dosCombination: "The file says: combination {combination}.",
    dosBinary: "Cannot type binary files.",
    dosFileNotFound: "File not found - {file}",
    dosFileRequired: "Must supply file name.",
    dosCommandNotFound: "Bad command or file name.",
    dosExit: "A> exit\nYou power down the machine and step back into the cave.",
    cannotTakeOnBus: "You cannot take anything while on the bus.",
    cannotDropOnBus: "You cannot drop anything while on the bus.",
    busCannotGo: "The bus cannot go this way.",
    noBusHere: "There is no bus here.",
    alreadyInBus: "You are already in the bus.",
    alreadyOffBus: "You are already off the bus.",
    noBusLicense: "You are not licensed for this type of vehicle.",
    boardedBus: "You board the bus and take the driver's seat.",
    leftBus: "You hop off the bus.",
    gateWontOpen: "The gate will not open.",
    deathByCliff: "You fall down the cliff and land on your head. You are dead.",
    deathByBusCliff: "The bus flies off the cliff and explodes at the bottom. You are dead.",
    mailLocked: "The mail chute is locked.",
    onBusDescription: "You are driving the bus.",
    jarRemoved: "You remove it from the jar.",
    jarDoesNotFit: "That will not fit in the jar.",
    jarExploded: "As the jar impacts the ground, it explodes into many pieces.",
    fellThroughHole: "The explosion opens a hole in the ground, and you fall through.",
    deathByBusHole: "The bus falls down the hole and explodes. You are dead.",
    blackLightOn: "The switch is now in the on position.",
    blackLightOff: "The switch is now in the off position.",
    blackLightDescription:
      "The room is lit by a black light, causing the fish, and some of your objects, to give off an eerie glow.",
    boneClue: "The black light reveals writing on the bone: For an explosive time, go to Fourth Street and Vermont.",
    classroomLocked: "The classroom door is locked.",
    notEnoughPoints: "You have not achieved enough points to connect to endgame.",
    endgameWelcome: "Welcome to the endgame. You are a truly noble adventurer.",
    endgameLocked: "You need ninety regular points and an endgame login to open this door.",
    correctAnswer: "Correct.",
    incorrectAnswer: "That answer is incorrect.",
    won: "You have reached the winner's room with every treasure. Congratulations, you have won Dunnet! Choose Restart to play again.",
    wizardPassword: "The wizard password is 'moby'.",
    climbTree: "You get about two feet up the palm, then fall back. The tree is very unsteady.",
    nothingToClimb: "There is nothing here to climb.",
    cannotClimb: "You cannot climb that.",
    drivingInstruction: "To drive while on the bus, choose a direction.",
    notOnVehicle: "You cannot drive unless you are in a vehicle.",
    help: [
      "Choose an action to move, inspect the room, manage your inventory, or interact with what you can see. The action list changes with the current room and your inventory.",
      "Your lamp is always lit while you carry it. If you have a key that opens a door, just move in that direction; you do not need to unlock it first.",
      "You score no points until a treasure reaches one of the special scoring places. Score changes as soon as a treasure arrives, and some hazards can damage or taint a treasure after it has been scored.",
      "Some routes are one-way or close behind you, and some dangers are permanent. Check your score often, examine things for clues, and remember that every move is a deliberate choice.",
    ],
    saveUnavailable: "Progress is saved automatically in this browser.",
    restoreUnavailable: "Progress is restored automatically when the game is opened.",
  };

  // src/data/content/clues.json
  var clues_default = [
    {
      id: "pokey-name",
      title: "VAX name",
      text: "The VAX sign names this computer 'pokey'.",
      triggers: [{ kind: "room", id: "computer-room" }],
    },
    {
      id: "vax-login",
      title: "Pokey login",
      text: "You successfully logged in as toukmond with the password robert.",
      triggers: [{ kind: "rule", id: "logged-in" }],
    },
    {
      id: "mailroom-names",
      title: "Mailroom names",
      text: "Readable names: Jeffrey Collier, Robert Toukmond, and Thomas Stock.",
      triggers: [{ kind: "item", id: "bins" }],
    },
    {
      id: "paper-password",
      title: "Slip of paper",
      text: "Remember the word: worms.",
      triggers: [
        { kind: "item", id: "paper" },
        { kind: "message", id: "paperAscii" },
      ],
    },
    {
      id: "cave-dream",
      title: "Cave dream",
      text: "A dream points to buried treasure beneath a bare room with a horseshoe-shaped boulder.",
      triggers: [{ kind: "message", id: "caveDream" }],
    },
    {
      id: "towel-character",
      title: "Towel detail",
      text: "The beach towel has a picture of Snoopy on it.",
      triggers: [{ kind: "item", id: "towel" }],
    },
    {
      id: "shovel-price",
      title: "Shovel tag",
      text: "The shovel's price tag reads $19.99, or $20 to the nearest dollar.",
      triggers: [{ kind: "item", id: "shovel" }],
    },
    {
      id: "rms-author",
      title: "RMS statuette",
      text: "The statuette depicts Richard Stallman, author of EMACS.",
      triggers: [{ kind: "item", id: "rms" }],
    },
    {
      id: "cpu-memory",
      title: "VAX CPU board",
      text: "The VAX CPU board has 2 megabytes of RAM.",
      triggers: [{ kind: "item", id: "cpu" }],
    },
    {
      id: "bus-company",
      title: "Tour bus company",
      text: "The tour bus is operated by MobyTours.",
      triggers: [{ kind: "item", id: "bus" }],
    },
    {
      id: "bear-type",
      title: "Bear",
      text: "The bear is a grizzly.",
      triggers: [{ kind: "item", id: "bear" }],
    },
    {
      id: "weight-pounds",
      title: "Weight",
      text: "The heavy exercise weight weighs 10 pounds.",
      triggers: [{ kind: "item", id: "weight" }],
    },
    {
      id: "treasure-chute",
      title: "Scoring chute",
      text: "Put treasures in the cave chute for points.",
      triggers: [{ kind: "item", id: "chute" }],
    },
    {
      id: "treasure-places",
      title: "Scoring places",
      text: "There are four regular-game places where treasures can be deposited for points.",
      triggers: [{ kind: "rule", id: "treasure-locations-visited" }],
    },
    {
      id: "pc-instructions",
      title: "PC instructions",
      text: "Insert a floppy disk, then reset the PC.",
      triggers: [{ kind: "room", id: "pc-area" }],
    },
    {
      id: "dos-combination",
      title: "Locked-door code",
      text: "The FOO.TXT file gives the three-digit combination {combination}.",
      triggers: [{ kind: "rule", id: "combination-known" }],
    },
    {
      id: "bone-writing",
      title: "Bone writing",
      text: "For an explosive time, go to Fourth Street and Vermont.",
      triggers: [{ kind: "message", id: "boneClue" }],
    },
    {
      id: "museum-gate",
      title: "Museum gate",
      text: "The museum gate opens only for the tour bus.",
      triggers: [{ kind: "message", id: "museumGateDescription" }],
    },
    {
      id: "classroom-rule",
      title: "Classroom rule",
      text: "No children are allowed downstairs.",
      triggers: [{ kind: "item", id: "blackboard" }],
    },
    {
      id: "key-upgrade",
      title: "Key upgrade",
      text: "Put the brass key in the upgrade box to obtain a higher-level key.",
      triggers: [{ kind: "item", id: "box" }],
    },
    {
      id: "network-protocol",
      title: "Computer network",
      text: "The link between Pokey and Gamma uses TCP/IP.",
      triggers: [{ kind: "message", id: "unixWelcome" }],
    },
    {
      id: "ftp-identity",
      title: "Gamma FTP identity",
      text: "The identity used for anonymous FTP to Gamma was {ftpIdentity}.",
      triggers: [{ kind: "rule", id: "ftp-connected" }],
    },
    {
      id: "dug-cpu",
      title: "First excavation",
      text: "The soft ground at the road fork concealed a VAX CPU board.",
      triggers: [{ kind: "rule", id: "fork-dug" }],
    },
    {
      id: "dug-platinum",
      title: "Cave excavation",
      text: "The bare cave room concealed a platinum bar beneath its ground.",
      triggers: [{ kind: "rule", id: "horseshoe-dug" }],
    },
    {
      id: "state-street",
      title: "Town streets",
      text: "Vermont Avenue is the town street named after a U.S. state.",
      triggers: [{ kind: "room", id: "first-vermont" }],
    },
    {
      id: "subway-street",
      title: "Subway location",
      text: "The Vermont Street subway station is reached from Fourth Street.",
      triggers: [{ kind: "room", id: "vermont-station" }],
    },
    {
      id: "town-corners",
      title: "Town survey",
      text: "You counted 24 town corners, excluding the post office corner.",
      triggers: [{ kind: "rule", id: "town-explored" }],
    },
    {
      id: "endgame-name",
      title: "Endgame machine",
      text: "The machine at the endgame approach is named 'endgame'.",
      triggers: [{ kind: "room", id: "endgame-computer-room" }],
    },
  ];

  // src/data/content/questions.json
  var questions_default = [
    {
      id: "pokey-password",
      question: "What is your password on the machine called 'pokey'?",
      answers: ["robert"],
      choices: ["robert", "worms", "foo", "moby"],
    },
    {
      id: "ftp-password",
      question: "What password did you use during anonymous FTP to Gamma?",
      answers: ["foo"],
      choices: ["foo", "robert", "guest", "reader"],
    },
    {
      id: "treasure-places",
      question: "Excluding the endgame, how many places are there where you can deposit treasures for points?",
      answers: ["4", "four"],
      choices: ["4", "2", "5", "7"],
    },
    {
      id: "endgame-login",
      question: "What is your login name on the 'endgame' machine?",
      answers: ["toukmond"],
      choices: ["toukmond", "anonymous", "guest", "robert"],
    },
    {
      id: "shovel-price",
      question: "What is the nearest whole dollar to the price on the shovel's tag?",
      answers: ["20", "twenty"],
      choices: ["20", "19", "25", "10"],
    },
    {
      id: "bus-company",
      question: "What is the name of the bus company serving the town?",
      answers: ["mobytours"],
      choices: ["mobytours", "grayline", "ramada", "continental"],
    },
    {
      id: "mailroom-name",
      question: "Give either of the two last names in the mailroom, other than your own.",
      answers: ["collier", "stock"],
      choices: ["collier", "stock", "schnell", "stallman"],
    },
    {
      id: "towel-character",
      question: "What cartoon character is on the towel?",
      answers: ["snoopy"],
      choices: ["snoopy", "garfield", "mickey", "charlie"],
    },
    {
      id: "emacs-author",
      question: "What is the last name of the author of EMACS?",
      answers: ["stallman"],
      choices: ["stallman", "torvalds", "ritchie", "knuth"],
    },
    {
      id: "cpu-memory",
      question: "How many megabytes of memory are on the CPU board for the VAX?",
      answers: ["2", "two"],
      choices: ["2", "1", "4", "8"],
    },
    {
      id: "state-street",
      question: "Which street in town is named after a U.S. state?",
      answers: ["vermont"],
      choices: ["vermont", "maple", "main", "sycamore"],
    },
    {
      id: "weight-pounds",
      question: "How many pounds did the weight weigh?",
      answers: ["10", "ten"],
      choices: ["10", "5", "15", "20"],
    },
    {
      id: "subway-street",
      question: "Name the street that runs right over the subway stop.",
      answers: ["fourth", "4", "4th"],
      choices: ["fourth", "first", "third", "fifth"],
    },
    {
      id: "town-corners",
      question: "How many corners are there in town, excluding the one with the post office?",
      answers: ["24", "twentyfour", "twenty-four"],
      choices: ["24", "20", "28", "32"],
    },
    {
      id: "bear-type",
      question: "What type of bear was hiding your key?",
      answers: ["grizzly"],
      choices: ["grizzly", "black", "polar", "brown"],
    },
    {
      id: "dug-object",
      question: "Name either of the two objects you found by digging.",
      answers: ["cpu", "card", "vax", "board", "platinum"],
      choices: ["cpu", "axe", "diamond", "floppy"],
    },
    {
      id: "network-protocol",
      question: "What network protocol is used between pokey and gamma?",
      answers: ["tcp/ip", "ip", "tcp"],
      choices: ["tcp/ip", "udp", "ftp", "http"],
    },
    {
      id: "fallback-question",
      question: "No more questions remain. Choose foo to continue.",
      answers: ["foo"],
      choices: ["foo", "bar", "baz", "moby"],
    },
  ];

  // src/data/commands/ftp.json
  var ftp_default = [
    { id: "ascii", label: "ASCII transfer", aliases: [], handlerId: "ascii-transfer" },
    { id: "binary", label: "Binary transfer", aliases: ["bin"], handlerId: "binary-transfer" },
    { id: "send", label: "Send item", aliases: ["put"], handlerId: "send-file" },
    { id: "help", label: "FTP help", aliases: [], handlerId: "ftp-help" },
    { id: "quit", label: "Quit FTP", aliases: ["exit"], handlerId: "exit-ftp" },
  ];

  // src/data/commands/dos.json
  var dos_default = [
    { id: "dir", label: "List disk", aliases: [], handlerId: "dos-list" },
    { id: "type", label: "Read file", aliases: [], handlerId: "dos-type" },
    { id: "exit", label: "Exit DOS", aliases: ["quit"], handlerId: "dos-exit" },
  ];

  // src/data/commands/unix.json
  var unix_default = [
    { id: "ls", label: "List files", aliases: [], handlerId: "list-files" },
    { id: "pwd", label: "Show path", aliases: [], handlerId: "show-path" },
    { id: "cd", label: "Change directory", aliases: [], handlerId: "change-directory" },
    { id: "ftp", label: "FTP to Gamma", aliases: [], handlerId: "open-ftp" },
    { id: "rlogin", label: "Remote login to Gamma", aliases: ["ssh"], handlerId: "remote-login" },
    { id: "uncompress", label: "Uncompress paper", aliases: [], handlerId: "uncompress" },
    { id: "cat", label: "Read file", aliases: [], handlerId: "read-file" },
    { id: "exit", label: "Exit console", aliases: ["quit"], handlerId: "exit-unix" },
    { id: "help", label: "Help", aliases: [], handlerId: "unix-help" },
  ];

  // src/data/ui-symbols.json
  var ui_symbols_default = [
    { id: "player", glyph: "@", label: "player" },
    { id: "location", glyph: "#", label: "visited" },
    { id: "connection", glyph: "- / \\", label: "route" },
  ];

  // src/data/ui-classification.json
  var ui_classification_default = {
    itemCategories: [
      {
        id: "treasure",
        glyph: "$",
        label: "treasure",
        itemIds: [
          "diamond",
          "gold",
          "silver",
          "platinum",
          "emerald",
          "coins",
          "egg",
          "ruby",
          "amethyst",
          "mona",
          "bill",
        ],
      },
      {
        id: "tool",
        glyph: "*",
        label: "tool or supply",
        itemIds: [
          "shovel",
          "lamp",
          "cpu",
          "food",
          "key",
          "rms",
          "weight",
          "life-preserver",
          "axe",
          "floppy",
          "computer",
          "dial",
          "ladder",
          "button",
          "pc",
          "bus",
          "switch",
          "train",
        ],
      },
      {
        id: "container",
        glyph: "J",
        label: "container",
        itemIds: ["jar", "urinal", "chute", "box", "mail", "tanks", "disposal"],
      },
      {
        id: "clue",
        glyph: "?",
        label: "clue",
        itemIds: ["paper", "license", "towel", "bone", "bins", "painting", "blackboard", "gate"],
      },
      {
        id: "hazard",
        glyph: "!",
        label: "hazard",
        itemIds: ["nitric", "glycerine", "coconuts", "bear", "protoplasm", "lake", "urine", "cliff"],
      },
      {
        id: "scenery",
        glyph: "=",
        label: "scenery",
        itemIds: ["boulder", "trees", "soft-ground", "bed", "pipes", "cable", "skeleton", "fish"],
      },
    ],
    exitStates: [
      { id: "available", glyph: "E/W", label: "available road" },
      { id: "blocked", glyph: "!E/W", label: "blocked road" },
    ],
    regionAtmospheres: [
      { id: "outdoors", regions: ["Scoring", "Opening roads", "Health Club and Lake", "Cave Entrance"] },
      { id: "building", regions: ["Old Building", "Remote Computer", "PC Preparation"] },
      { id: "cave", regions: ["Maze", "Upper Cave", "Containers", "Lower Cave", "Colored Cave", "Deep Cave"] },
      { id: "town", regions: ["Town"] },
      { id: "museum", regions: ["Museum", "Subway"] },
      { id: "endgame", regions: ["Endgame Approach", "Endgame"] },
    ],
  };

  // src/data/world/initial-state.json
  var initial_state_default = {
    currentRoom: "dead-end",
    inventory: ["lamp"],
    roomObjects: {
      "treasure-room": [],
      "dead-end": ["shovel"],
      "dirt-road": ["boulder"],
      fork: [],
      "northeast-road": [],
      "building-front": [],
      "southeast-road": ["food"],
      "bear-hangout": ["bear"],
      "old-building-hallway": [],
      mailroom: [],
      "computer-room": [],
      meadow: ["lamp", "license", "silver"],
      "receiving-room": [],
      "northbound-hallway": [],
      sauna: [],
      "hallway-end": [],
      "weight-room": ["weight", "life-preserver"],
      "maze-button-room": [],
      "maze-northwest": [],
      "maze-thirsty": ["rms", "floppy"],
      "maze-twenty": [],
      "maze-daze": [],
      "maze-cabbage": [],
      "reception-area": [],
      "health-club-front": [],
      "lakefront-north": [],
      "lakefront-south": [],
      "hidden-area": ["emerald"],
      "cave-entrance": [],
      "misty-room": ["gold"],
      "cave-east-west-passage": [],
      "cave-north-south-west-junction": [],
      "north-end-cave-passage": [],
      "south-end-cave-passage": [],
      bedroom: [],
      bathroom: [],
      "urinal-room": [],
      "northeast-cave-passage-end": [],
      "cave-junction": [],
      "southwest-cave-passage-end": [],
      "east-end-cave-passage": [],
      "west-end-cave-passage": [],
      "horseshoe-boulder-room": [],
      "empty-cave-room": [],
      "blue-room": [],
      "yellow-room": [],
      "red-room": ["towel"],
      "long-hallway-middle": [],
      "long-hallway-three-quarter-north": [],
      "north-end-long-hallway": [],
      "long-hallway-three-quarter-south": [],
      "south-end-long-hallway": [],
      "stair-landing": ["box"],
      staircase: [],
      "top-of-staircase": [],
      "northeast-crawlway": [],
      "small-crawlspace": ["axe"],
      "gamma-computing-center": [],
      "pc-area": [],
      "post-office": [],
      "main-maple": [],
      "main-oaktree": [],
      "main-vermont": [],
      "main-sycamore": [],
      "first-maple": [],
      "first-oaktree": [],
      "first-vermont": [],
      "first-sycamore": [],
      "second-maple": [],
      "second-oaktree": [],
      "second-vermont": [],
      "second-sycamore": [],
      "third-maple": [],
      "third-oaktree": [],
      "third-vermont": [],
      "third-sycamore": [],
      "fourth-maple": [],
      "fourth-oaktree": [],
      "fourth-vermont": ["egg"],
      "fourth-sycamore": [],
      "fifth-maple": [],
      "fifth-oaktree": ["coins"],
      "fifth-vermont": [],
      "fifth-sycamore": ["bus"],
      "museum-entrance": [],
      "museum-lobby": ["bone"],
      "geological-display": [],
      "marine-life-area": ["jar", "ruby"],
      "maintenance-room": ["nitric"],
      classroom: ["glycerine"],
      "vermont-station": [],
      "museum-station": [],
      "north-south-tunnel": [],
      "north-end-tunnel": [],
      "top-subway-stairs": [],
      "bottom-subway-stairs": ["amethyst"],
      "endgame-computer-room": [],
      "endgame-hallway-one": [],
      "question-room-one": [],
      "endgame-hallway-two": [],
      "question-room-two": [],
      "endgame-hallway-three": [],
      "question-room-three": [],
      "endgame-treasure-room": ["bill"],
      "winners-room": ["mona"],
    },
    diggables: {
      "treasure-room": null,
      "dead-end": null,
      "dirt-road": null,
      fork: ["cpu"],
      "northeast-road": null,
      "building-front": null,
      "southeast-road": null,
      "bear-hangout": null,
      "old-building-hallway": null,
      mailroom: null,
      "computer-room": null,
      meadow: null,
      "receiving-room": null,
      "northbound-hallway": null,
      sauna: null,
      "hallway-end": null,
      "weight-room": null,
      "maze-button-room": null,
      "maze-northwest": null,
      "maze-thirsty": null,
      "maze-twenty": null,
      "maze-daze": null,
      "maze-cabbage": null,
      "reception-area": null,
      "health-club-front": null,
      "lakefront-north": null,
      "lakefront-south": null,
      "hidden-area": null,
      "cave-entrance": null,
      "misty-room": null,
      "cave-east-west-passage": null,
      "cave-north-south-west-junction": null,
      "north-end-cave-passage": null,
      "south-end-cave-passage": null,
      bedroom: null,
      bathroom: null,
      "urinal-room": null,
      "northeast-cave-passage-end": null,
      "cave-junction": null,
      "southwest-cave-passage-end": null,
      "east-end-cave-passage": null,
      "west-end-cave-passage": null,
      "horseshoe-boulder-room": ["platinum"],
      "empty-cave-room": null,
      "blue-room": null,
      "yellow-room": null,
      "red-room": null,
      "long-hallway-middle": null,
      "long-hallway-three-quarter-north": null,
      "north-end-long-hallway": null,
      "long-hallway-three-quarter-south": null,
      "south-end-long-hallway": null,
      "stair-landing": null,
      staircase: null,
      "top-of-staircase": null,
      "northeast-crawlway": null,
      "small-crawlspace": null,
      "gamma-computing-center": null,
      "pc-area": null,
      "post-office": null,
      "main-maple": null,
      "main-oaktree": null,
      "main-vermont": null,
      "main-sycamore": null,
      "first-maple": null,
      "first-oaktree": null,
      "first-vermont": null,
      "first-sycamore": null,
      "second-maple": null,
      "second-oaktree": null,
      "second-vermont": null,
      "second-sycamore": null,
      "third-maple": null,
      "third-oaktree": null,
      "third-vermont": null,
      "third-sycamore": null,
      "fourth-maple": null,
      "fourth-oaktree": null,
      "fourth-vermont": null,
      "fourth-sycamore": null,
      "fifth-maple": null,
      "fifth-oaktree": null,
      "fifth-vermont": null,
      "fifth-sycamore": null,
      "museum-entrance": null,
      "museum-lobby": null,
      "geological-display": null,
      "marine-life-area": null,
      "maintenance-room": null,
      classroom: null,
      "vermont-station": null,
      "museum-station": null,
      "north-south-tunnel": null,
      "north-end-tunnel": null,
      "top-subway-stairs": null,
      "bottom-subway-stairs": null,
      "endgame-computer-room": null,
      "endgame-hallway-one": null,
      "question-room-one": null,
      "endgame-hallway-two": null,
      "question-room-two": null,
      "endgame-hallway-three": null,
      "question-room-three": null,
      "endgame-treasure-room": null,
      "winners-room": null,
    },
    turn: 0,
    score: 0,
    capacity: 11,
    buildingGateOpen: false,
    mazeWeightOnButton: false,
    computerRepaired: false,
    saunaLevel: 0,
    keyLevel: 0,
    needsUrination: true,
    combination: 550,
    ethernetConnected: true,
  };

  // src/data/world/items.json
  var items_default = [
    {
      id: "shovel",
      legacyId: 0,
      name: "Shovel",
      glyph: "*",
      weight: 2,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "shovel.o",
      aliases: ["shovel"],
      examination: "It is a normal shovel with a price tag attached that says $19.99.",
    },
    {
      id: "lamp",
      legacyId: 1,
      name: "Lamp",
      glyph: "!",
      weight: 1,
      maximumCopies: 2,
      points: 0,
      portable: true,
      unixFile: "lamp.o",
      aliases: ["lamp"],
      examination: "The lamp is hand-crafted by Geppetto.",
    },
    {
      id: "cpu",
      legacyId: 2,
      name: "Computer board",
      glyph: "*",
      weight: 1,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "cpu.o",
      aliases: ["cpu", "board", "card", "chip"],
      examination: "The CPU board has a VAX chip on it. It seems to have 2 megabytes of RAM onboard.",
    },
    {
      id: "food",
      legacyId: 3,
      name: "Food",
      glyph: "*",
      weight: 1,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "food.o",
      aliases: ["food"],
      examination: "It looks like some kind of meat and smells pretty bad.",
    },
    {
      id: "key",
      legacyId: 4,
      name: "Brass key",
      glyph: "$",
      weight: 1,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "key.o",
      aliases: ["key"],
      examination: "It is a shiny brass key.",
    },
    {
      id: "paper",
      legacyId: 5,
      name: "Slip of paper",
      glyph: "*",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "paper.o",
      aliases: ["paper", "slip"],
      examination: "The paper says: Don't forget to type 'help'. Remember this word: worms.",
    },
    {
      id: "rms",
      legacyId: 6,
      name: "RMS statuette",
      glyph: "*",
      weight: 2,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "rms.o",
      aliases: ["rms", "statue", "statuette", "stallman"],
      examination: "It is the likeness of Richard Stallman, author of EMACS. You notice that he is not wearing shoes.",
    },
    {
      id: "diamond",
      legacyId: 7,
      name: "Diamond",
      glyph: "$",
      weight: 2,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "diamond.o",
      aliases: ["diamond"],
      examination: "You see nothing special about the beautiful diamond.",
    },
    {
      id: "gold",
      legacyId: 11,
      name: "Gold bar",
      glyph: "$",
      weight: 1,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "gold.o",
      aliases: ["gold"],
      examination: "You see nothing special about the gold bar.",
    },
    {
      id: "weight",
      legacyId: 8,
      name: "10-pound weight",
      glyph: "*",
      weight: 10,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "weight.o",
      aliases: ["weight"],
      examination: "You observe that the weight is heavy.",
    },
    {
      id: "life-preserver",
      legacyId: 9,
      name: "Life preserver",
      glyph: "o",
      weight: 3,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "preserver.o",
      aliases: ["life", "preserver"],
      examination: "It says S. S. Minnow.",
    },
    {
      id: "silver",
      legacyId: 15,
      name: "Silver bar",
      glyph: "$",
      weight: 1,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "silver.o",
      aliases: ["silver"],
      examination: "You see nothing special about the silver bar.",
    },
    {
      id: "license",
      legacyId: 16,
      name: "Bus license",
      glyph: "*",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "license.o",
      aliases: ["license"],
      examination: "It has your picture on it.",
    },
    {
      id: "platinum",
      legacyId: 12,
      name: "Platinum bar",
      glyph: "$",
      weight: 1,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "platinum.o",
      aliases: ["platinum"],
      examination: "You see nothing special about the platinum bar.",
    },
    {
      id: "towel",
      legacyId: 13,
      name: "Beach towel",
      glyph: "~",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "towel.o",
      aliases: ["towel", "beach"],
      examination: "It has a picture of Snoopy on it.",
    },
    {
      id: "axe",
      legacyId: 14,
      name: "Axe",
      glyph: "/",
      weight: 1,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "axe.o",
      aliases: ["axe"],
      examination: "It is a sturdy axe.",
    },
    {
      id: "emerald",
      legacyId: 10,
      name: "Emerald bracelet",
      glyph: "$",
      weight: 1,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "bracelet.o",
      aliases: ["bracelet", "emerald"],
      examination: "You see nothing special about the emerald bracelet.",
    },
    {
      id: "floppy",
      legacyId: 27,
      name: "Floppy disk",
      glyph: "*",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "floppy.o",
      aliases: ["floppy", "disk"],
      examination: "It is an ordinary floppy disk.",
    },
    {
      id: "coins",
      legacyId: 17,
      name: "Valuable coins",
      glyph: "$",
      weight: 1,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "coins.o",
      aliases: ["coins"],
      examination: "They are old coins from the nineteenth century.",
    },
    {
      id: "egg",
      legacyId: 18,
      name: "Jewel-encrusted egg",
      glyph: "$",
      weight: 1,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "egg.o",
      aliases: ["egg"],
      examination: "It is a valuable Faberge egg.",
    },
    {
      id: "jar",
      legacyId: 19,
      name: "Glass jar",
      glyph: "J",
      weight: 1,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "jar.o",
      aliases: ["jar"],
      examination: "It is a plain glass jar.",
    },
    {
      id: "bone",
      legacyId: 20,
      name: "Dinosaur bone",
      glyph: "*",
      weight: 1,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "bone.o",
      aliases: ["bone"],
      examination: "It is an old dinosaur bone.",
    },
    {
      id: "nitric",
      legacyId: 21,
      name: "Nitric acid",
      glyph: "!",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "nitric.o",
      aliases: ["acid", "nitric"],
      examination: "It is a packet of nitric acid.",
    },
    {
      id: "glycerine",
      legacyId: 22,
      name: "Glycerine",
      glyph: "!",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: true,
      unixFile: "glycerine.o",
      aliases: ["glycerine"],
      examination: "It is a packet of glycerine.",
    },
    {
      id: "ruby",
      legacyId: 23,
      name: "Ruby",
      glyph: "$",
      weight: 2,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "ruby.o",
      aliases: ["ruby"],
      examination: "You see nothing special about the ruby.",
    },
    {
      id: "amethyst",
      legacyId: 24,
      name: "Amethyst",
      glyph: "$",
      weight: 2,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "amethyst.o",
      aliases: ["amethyst"],
      examination: "You see nothing special about the amethyst.",
    },
    {
      id: "mona",
      legacyId: 25,
      name: "Mona Lisa",
      glyph: "$",
      weight: 1,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "mona.o",
      aliases: ["mona"],
      examination: "It is the Mona Lisa.",
    },
    {
      id: "bill",
      legacyId: 26,
      name: "$100 bill",
      glyph: "$",
      weight: 0,
      maximumCopies: 1,
      points: 10,
      portable: true,
      unixFile: "bill.o",
      aliases: ["bill"],
      examination: "It is a genuine one-hundred-dollar bill.",
    },
    {
      id: "boulder",
      legacyId: -1,
      name: "Boulder",
      glyph: "#",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["boulder"],
      examination: "It is a large boulder. It cannot be moved.",
    },
    {
      id: "trees",
      legacyId: -2,
      name: "Royal palms",
      glyph: "^",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["tree", "trees", "palm", "palms"],
      examination: "The royal palms are tall and evenly spaced.",
    },
    {
      id: "coconuts",
      legacyId: -30,
      name: "Coconuts",
      glyph: "o",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["coconut", "coconuts"],
      examination: "The coconuts are hanging high in the royal palms.",
    },
    {
      id: "bear",
      legacyId: -3,
      name: "Bear",
      glyph: "B",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["bear"],
      examination: "It looks like a grizzly to me.",
    },
    {
      id: "protoplasm",
      legacyId: -6,
      name: "Pile of protoplasm",
      glyph: "~",
      weight: 0,
      maximumCopies: 99,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["protoplasm"],
      examination: "It is a worthless pile of protoplasm.",
    },
    {
      id: "soft-ground",
      legacyId: 255,
      name: "Soft ground",
      glyph: "~",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["ground", "dirt", "earth"],
      examination: "The ground is unusually soft, as if something is buried here.",
    },
    {
      id: "bins",
      legacyId: -4,
      name: "Mail bins",
      glyph: "=",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["bin", "bins"],
      examination:
        "All of the bins are empty. Three names remain readable: Jeffrey Collier, Robert Toukmond, and Thomas Stock.",
    },
    {
      id: "computer",
      legacyId: -5,
      name: "VAX computer",
      glyph: "[",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["computer", "cabinet", "vax", "ibm"],
      examination: "A cabinet is open where the VAX computer's CPU board should be installed.",
    },
    {
      id: "dial",
      legacyId: -7,
      name: "Sauna dial",
      glyph: "D",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["dial"],
      examination: "The dial points to a temperature scale which has long since faded away.",
    },
    {
      id: "ladder",
      legacyId: -27,
      name: "Ladder",
      glyph: "H",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["ladder"],
      examination: "It is a normal ladder that is permanently attached to the hole.",
    },
    {
      id: "button",
      legacyId: -8,
      name: "Maze button",
      glyph: "o",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["button"],
      examination: "It is a button set into the ground.",
    },
    {
      id: "lake",
      legacyId: -32,
      name: "Deep lake",
      glyph: "~",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["lake", "water"],
      examination: "The water is deep, dark, and very cold.",
    },
    {
      id: "chute",
      legacyId: -9,
      name: "Treasure chute",
      glyph: "v",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["chute"],
      examination: "The sign says to put treasures here for points.",
    },
    {
      id: "painting",
      legacyId: -10,
      name: "Velvet painting",
      glyph: "P",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["painting"],
      examination: "It is a velvet painting of Elvis Presley. It is nailed to the wall.",
    },
    {
      id: "bed",
      legacyId: -11,
      name: "Queen-sized bed",
      glyph: "=",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["bed"],
      examination: "It is a queen-sized bed with a very firm mattress.",
    },
    {
      id: "urinal",
      legacyId: -12,
      name: "Urinal",
      glyph: "U",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["urinal"],
      examination: "The urinal is clean. Its drain is a hole too small for a person, and the flush handle is spotless.",
    },
    {
      id: "urine",
      legacyId: -13,
      name: "Urine",
      glyph: "~",
      weight: 0,
      maximumCopies: 99,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["urine"],
      examination: "It is best not to examine that.",
    },
    {
      id: "pipes",
      legacyId: -14,
      name: "Exposed pipes",
      glyph: "|",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["pipes", "pipe"],
      examination: "The exposed pipes are where a sink used to be.",
    },
    {
      id: "box",
      legacyId: -15,
      name: "Key-upgrade box",
      glyph: "#",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["box", "slit"],
      examination: "The box has a slit and says: For key upgrade, put key in here.",
    },
    {
      id: "cable",
      legacyId: -16,
      name: "Ethernet cable",
      glyph: "-",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["cable", "ethernet"],
      examination: "It is the ethernet cable connecting Gamma to the network.",
    },
    {
      id: "pc",
      legacyId: -29,
      name: "Personal computer",
      glyph: "[",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["pc", "drive"],
      examination: "It is a personal computer with one floppy disk drive.",
    },
    {
      id: "mail",
      legacyId: -17,
      name: "Express mail drop",
      glyph: "M",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["mail", "drop"],
      examination: "It says express mail on it.",
    },
    {
      id: "bus",
      legacyId: -18,
      name: "Tour bus",
      glyph: "B",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["bus"],
      examination: "It is a thirty-five passenger bus marked MobyTours.",
    },
    {
      id: "cliff",
      legacyId: -20,
      name: "Cliff",
      glyph: "|",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["cliff"],
      examination: "It is a very high cliff.",
    },
    {
      id: "skeleton",
      legacyId: -21,
      name: "Dinosaur skeleton",
      glyph: "#",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["skeleton", "dinosaur"],
      examination: "You know little about dinosaurs, but this skeleton is very big.",
    },
    {
      id: "fish",
      legacyId: -22,
      name: "Dead fish",
      glyph: "<",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["fish"],
      examination: "The fish look as if they were once beautiful.",
    },
    {
      id: "tanks",
      legacyId: -23,
      name: "Fish tanks",
      glyph: "=",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["tanks", "tank"],
      examination: "The tanks are filled with dead fish.",
    },
    {
      id: "switch",
      legacyId: -24,
      name: "Black-light switch",
      glyph: "+",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["switch"],
      examination: "It is a switch marked BL.",
    },
    {
      id: "blackboard",
      legacyId: -25,
      name: "Blackboard",
      glyph: "=",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["blackboard"],
      examination: "It says: No children allowed downstairs.",
    },
    {
      id: "train",
      legacyId: -28,
      name: "Subway train",
      glyph: ">",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["subway", "train"],
      examination: "It is a passenger train ready to go.",
    },
    {
      id: "disposal",
      legacyId: -26,
      name: "Garbage disposal",
      glyph: "v",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["disposal", "garbage"],
      examination: "It is a large garbage disposal.",
    },
    {
      id: "gate",
      legacyId: -19,
      name: "Building gate",
      glyph: "=",
      weight: 0,
      maximumCopies: 1,
      points: 0,
      portable: false,
      unixFile: null,
      aliases: ["gate", "door"],
      examination: "It is a large metal gate that is too big to climb over.",
    },
  ];

  // src/data/world/rooms.json
  var rooms_default = [
    {
      id: "treasure-room",
      legacyId: 0,
      name: "Treasure room",
      description: "You are in the treasure room. A door leads out to the north.",
      region: "Scoring",
      layout: {
        x: 80,
        y: 1,
      },
      naturallyLit: true,
      exits: {},
      conditionalExits: ["north"],
      scenery: [],
    },
    {
      id: "dead-end",
      legacyId: 1,
      name: "Dead end",
      description:
        "You are at a dead end of a dirt road. The road goes to the east. In the distance, it appears to fork. Tall royal palms are spaced evenly along it.",
      region: "Opening roads",
      layout: {
        x: 0,
        y: 1,
      },
      naturallyLit: true,
      exits: {
        east: "dirt-road",
      },
      conditionalExits: [],
      scenery: ["trees", "coconuts"],
    },
    {
      id: "dirt-road",
      legacyId: 2,
      name: "E/W Dirt road",
      description:
        "You are on the continuation of a dirt road. There are more trees on both sides of you. The road continues to the east and west.",
      region: "Opening roads",
      layout: {
        x: 1,
        y: 1,
      },
      naturallyLit: true,
      exits: {
        east: "fork",
        west: "dead-end",
      },
      conditionalExits: [],
      scenery: ["trees", "coconuts"],
    },
    {
      id: "fork",
      legacyId: 3,
      name: "Fork",
      description:
        "You are at a fork of two passages, one to the northeast and one to the southeast. The ground here seems very soft. You can also go back west.",
      region: "Opening roads",
      layout: {
        x: 2,
        y: 1,
      },
      naturallyLit: true,
      exits: {
        west: "dirt-road",
        northeast: "northeast-road",
        southeast: "southeast-road",
      },
      conditionalExits: [],
      scenery: ["soft-ground"],
    },
    {
      id: "northeast-road",
      legacyId: 4,
      name: "NE/SW road",
      description: "You are on a northeast/southwest road.",
      region: "Opening roads",
      layout: {
        x: 3,
        y: 0,
      },
      naturallyLit: true,
      exits: {
        northeast: "building-front",
        southwest: "fork",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "building-front",
      legacyId: 5,
      name: "Building front",
      description:
        "You are at the end of the road. There is a building in front of you to the northeast, and the road leads back to the southwest.",
      region: "Opening roads",
      layout: {
        x: 4,
        y: -1,
      },
      naturallyLit: true,
      exits: {
        southwest: "northeast-road",
      },
      conditionalExits: ["northeast", "in"],
      scenery: ["gate"],
    },
    {
      id: "southeast-road",
      legacyId: 6,
      name: "SE/NW road",
      description: "You are on a southeast/northwest road.",
      region: "Opening roads",
      layout: {
        x: 3,
        y: 2,
      },
      naturallyLit: true,
      exits: {
        southeast: "bear-hangout",
        northwest: "fork",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "bear-hangout",
      legacyId: 7,
      name: "Bear hangout",
      description: "You are standing at the end of a road. A passage leads back to the northwest.",
      region: "Opening roads",
      layout: {
        x: 4,
        y: 3,
      },
      naturallyLit: true,
      exits: {
        northwest: "southeast-road",
        southwest: "hidden-area",
      },
      conditionalExits: ["southeast"],
      scenery: [],
    },
    {
      id: "old-building-hallway",
      legacyId: 8,
      name: "Old Building hallway",
      description:
        "You are in the hallway of an old building. There are rooms to the east and west, and doors leading out to the north and southwest.",
      region: "Old Building",
      layout: {
        x: 5,
        y: -2,
      },
      naturallyLit: true,
      exits: {
        south: "building-front",
        east: "mailroom",
        west: "computer-room",
        southwest: "building-front",
        out: "building-front",
      },
      conditionalExits: ["north"],
      scenery: [],
    },
    {
      id: "mailroom",
      legacyId: 9,
      name: "Mailroom",
      description:
        "You are in a mailroom. There are many bins where the mail is usually kept. The exit is to the west.",
      region: "Old Building",
      layout: {
        x: 6,
        y: -2,
      },
      naturallyLit: true,
      exits: {
        west: "old-building-hallway",
      },
      conditionalExits: [],
      scenery: ["bins"],
    },
    {
      id: "computer-room",
      legacyId: 10,
      name: "Computer room",
      description:
        "You are in a computer room. Most of the equipment has been removed. A VAX 11/780 stands in front of you with one cabinet wide open. A sign on the front reads: This VAX is named 'pokey'. Its console is where you type commands. The exit is to the east.",
      region: "Old Building",
      layout: {
        x: 4,
        y: -2,
      },
      naturallyLit: true,
      exits: {
        east: "old-building-hallway",
      },
      conditionalExits: [],
      scenery: ["computer"],
    },
    {
      id: "meadow",
      legacyId: 11,
      name: "Meadow",
      description:
        "You are in a meadow in the back of an old building. A small path leads to the west, and a door leads to the south.",
      region: "Old Building",
      layout: {
        x: 5,
        y: -3,
      },
      naturallyLit: true,
      exits: {
        south: "old-building-hallway",
        west: "post-office",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "receiving-room",
      legacyId: 12,
      name: "Receiving room",
      description: "You are in a round, stone room with a door to the east. A sign on the wall reads: receiving room.",
      region: "Old Building",
      layout: {
        x: 8,
        y: -2,
      },
      naturallyLit: true,
      exits: {
        east: "northbound-hallway",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "northbound-hallway",
      legacyId: 13,
      name: "Northbound Hallway",
      description:
        "You are at the south end of a hallway that leads to the north. There are rooms to the east and west.",
      region: "Old Building",
      layout: {
        x: 9,
        y: -2,
      },
      naturallyLit: true,
      exits: {
        north: "hallway-end",
        east: "sauna",
        west: "receiving-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "sauna",
      legacyId: 14,
      name: "Sauna",
      description:
        "You are in a sauna. There is nothing in the room except for a dial on the wall. A door leads out to the west.",
      region: "Old Building",
      layout: {
        x: 10,
        y: -2,
      },
      naturallyLit: false,
      exits: {
        west: "northbound-hallway",
      },
      conditionalExits: [],
      scenery: ["dial"],
    },
    {
      id: "hallway-end",
      legacyId: 15,
      name: "End of N/S Hallway",
      description:
        "You are at the end of a north/south hallway. You can go back to the south, or off to a room to the east.",
      region: "Old Building",
      layout: {
        x: 9,
        y: -3,
      },
      naturallyLit: false,
      exits: {
        south: "northbound-hallway",
        east: "weight-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "weight-room",
      legacyId: 16,
      name: "Weight room",
      description:
        "You are in an old weight room. All of the equipment is either destroyed or completely broken. There is a door to the west and a ladder leading down a hole in the floor.",
      region: "Old Building",
      layout: {
        x: 10,
        y: -3,
      },
      naturallyLit: false,
      exits: {
        west: "hallway-end",
      },
      conditionalExits: ["down"],
      scenery: ["ladder"],
    },
    {
      id: "maze-button-room",
      legacyId: 17,
      name: "Maze button room",
      description: "You are in a maze of twisty little passages, all alike. There is a button on the ground here.",
      region: "Maze",
      layout: {
        x: 10,
        y: -4,
      },
      naturallyLit: false,
      exits: {
        east: "maze-button-room",
        west: "maze-button-room",
        northeast: "maze-button-room",
        southeast: "maze-button-room",
        southwest: "maze-button-room",
        down: "maze-button-room",
      },
      conditionalExits: ["northwest", "up"],
      scenery: ["button", "ladder"],
    },
    {
      id: "maze-northwest",
      legacyId: 18,
      name: "Maze",
      description: "You are in a maze of little twisty passages, all alike.",
      region: "Maze",
      layout: {
        x: 9,
        y: -4,
      },
      naturallyLit: false,
      exits: {
        north: "maze-northwest",
        south: "maze-northwest",
        east: "maze-northwest",
        west: "maze-northwest",
        northeast: "maze-northwest",
        northwest: "maze-northwest",
        southwest: "maze-northwest",
        up: "maze-thirsty",
        down: "maze-northwest",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "maze-thirsty",
      legacyId: 19,
      name: "Maze",
      description: "You are in a maze of thirsty little passages, all alike.",
      region: "Maze",
      layout: {
        x: 9,
        y: -6,
      },
      naturallyLit: false,
      exits: {
        south: "maze-northwest",
        east: "maze-northwest",
        west: "maze-thirsty",
        northeast: "maze-thirsty",
        southeast: "maze-twenty",
        northwest: "maze-thirsty",
        southwest: "maze-thirsty",
        down: "maze-northwest",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "maze-twenty",
      legacyId: 20,
      name: "Maze",
      description: "You are in a maze of twenty little passages, all alike.",
      region: "Maze",
      layout: {
        x: 11,
        y: -6,
      },
      naturallyLit: false,
      exits: {
        west: "maze-northwest",
        down: "maze-daze",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "maze-daze",
      legacyId: 21,
      name: "Maze",
      description: "You are in a daze of twisty little passages, all alike.",
      region: "Maze",
      layout: {
        x: 12,
        y: -5,
      },
      naturallyLit: false,
      exits: {
        southeast: "maze-twenty",
        northwest: "maze-cabbage",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "maze-cabbage",
      legacyId: 22,
      name: "Maze",
      description: "You are in a maze of twisty little cabbages, all alike.",
      region: "Maze",
      layout: {
        x: 10,
        y: -5,
      },
      naturallyLit: false,
      exits: {
        north: "maze-northwest",
        south: "maze-northwest",
        east: "maze-northwest",
        west: "maze-northwest",
        northeast: "weight-room",
        southeast: "maze-northwest",
        northwest: "reception-area",
        southwest: "maze-northwest",
        up: "maze-northwest",
        down: "maze-northwest",
        in: "maze-northwest",
        out: "maze-northwest",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "reception-area",
      legacyId: 23,
      name: "Reception area",
      description:
        "You are in a reception area for a health and fitness center. The place appears recently ransacked, and nothing is left. There is a door to the south and a crawlspace to the southeast.",
      region: "Health Club and Lake",
      layout: {
        x: 8,
        y: -3,
      },
      naturallyLit: false,
      exits: {
        southeast: "maze-thirsty",
      },
      conditionalExits: ["south"],
      scenery: [],
    },
    {
      id: "health-club-front",
      legacyId: 24,
      name: "Health Club front",
      description:
        "You are outside a large building to the north which used to be a health and fitness center. A road leads to the south.",
      region: "Health Club and Lake",
      layout: {
        x: 8,
        y: -1,
      },
      naturallyLit: true,
      exits: {
        north: "reception-area",
        south: "lakefront-north",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "lakefront-north",
      legacyId: 25,
      name: "Lakefront North",
      description:
        "You are at the north side of a lake. On the other side you can see a road which leads to a cave. The water appears very deep.",
      region: "Health Club and Lake",
      layout: {
        x: 8,
        y: 1,
      },
      naturallyLit: true,
      exits: {
        north: "health-club-front",
      },
      conditionalExits: ["south", "in"],
      scenery: ["lake"],
    },
    {
      id: "lakefront-south",
      legacyId: 26,
      name: "Lakefront South",
      description: "You are at the south side of a lake. A road goes to the south.",
      region: "Health Club and Lake",
      layout: {
        x: 8,
        y: 3,
      },
      naturallyLit: true,
      exits: {
        south: "cave-entrance",
      },
      conditionalExits: ["north", "in"],
      scenery: ["lake"],
    },
    {
      id: "hidden-area",
      legacyId: 27,
      name: "Hidden area",
      description:
        "You are in a well-hidden area off to the side of a road. Back to the northeast through the brush you can see the bear hangout.",
      region: "Opening roads",
      layout: {
        x: 3,
        y: 4,
      },
      naturallyLit: true,
      exits: {
        northeast: "bear-hangout",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "cave-entrance",
      legacyId: 28,
      name: "Cave Entrance",
      description:
        "The entrance to a cave is to the south. To the north, a road leads towards a deep lake. A chute in the ground has a sign that says: put treasures here for points.",
      region: "Cave Entrance",
      layout: {
        x: 8,
        y: 5,
      },
      naturallyLit: true,
      exits: {
        north: "lakefront-south",
      },
      conditionalExits: ["south", "in"],
      scenery: ["chute"],
    },
    {
      id: "misty-room",
      legacyId: 29,
      name: "Misty Room",
      description:
        "You are in a misty, humid room carved into a mountain. To the north is the remains of a rockslide. To the east, a small passage leads away into the darkness.",
      region: "Upper Cave",
      layout: {
        x: 8,
        y: 6,
      },
      naturallyLit: false,
      exits: {
        east: "cave-east-west-passage",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "cave-east-west-passage",
      legacyId: 30,
      name: "Cave E/W passage",
      description:
        "You are in an east/west passageway. The walls are made of multicolored rock and are quite beautiful.",
      region: "Upper Cave",
      layout: {
        x: 9,
        y: 6,
      },
      naturallyLit: false,
      exits: {
        east: "cave-north-south-west-junction",
        west: "misty-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "cave-north-south-west-junction",
      legacyId: 31,
      name: "N/S/W Junction",
      description: "You are at the junction of two passages. One goes north/south, and the other goes west.",
      region: "Upper Cave",
      layout: {
        x: 10,
        y: 6,
      },
      naturallyLit: false,
      exits: {
        north: "north-end-cave-passage",
        south: "south-end-cave-passage",
        west: "cave-east-west-passage",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "north-end-cave-passage",
      legacyId: 32,
      name: "North end of cave passage",
      description:
        "You are at the north end of a north/south passageway. Stairs lead down from here. There is also a door leading west.",
      region: "Upper Cave",
      layout: {
        x: 10,
        y: 4,
      },
      naturallyLit: false,
      exits: {
        south: "cave-north-south-west-junction",
        down: "bedroom",
      },
      conditionalExits: ["west"],
      scenery: [],
    },
    {
      id: "south-end-cave-passage",
      legacyId: 33,
      name: "South end of cave passage",
      description:
        "You are at the south end of a north/south passageway. There is a hole in the floor here, into which you could probably fit.",
      region: "Upper Cave",
      layout: {
        x: 10,
        y: 8,
      },
      naturallyLit: false,
      exits: {
        north: "cave-north-south-west-junction",
        down: "bathroom",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "bedroom",
      legacyId: 34,
      name: "Bedroom",
      description:
        "You are in what appears to be a worker's bedroom. A queen-sized bed sits in the middle of the room, and a painting hangs on the wall. A door leads south, and stairways lead up and down.",
      region: "Upper Cave",
      layout: {
        x: 11,
        y: 4,
      },
      naturallyLit: false,
      exits: {
        south: "bathroom",
        up: "north-end-cave-passage",
        down: "northeast-cave-passage-end",
      },
      conditionalExits: [],
      scenery: ["painting", "bed"],
    },
    {
      id: "bathroom",
      legacyId: 35,
      name: "Bathroom",
      description:
        "You are in a workers' bathroom. A urinal hangs on one wall, with exposed pipes opposite it. The bedroom is to the north.",
      region: "Upper Cave",
      layout: {
        x: 11,
        y: 8,
      },
      naturallyLit: false,
      exits: {
        north: "bedroom",
      },
      conditionalExits: [],
      scenery: ["urinal", "pipes"],
    },
    {
      id: "urinal-room",
      legacyId: 36,
      name: "Urinal",
      description: "This hidden container tracks objects put through the urinal.",
      region: "Containers",
      layout: {
        x: 0,
        y: 10,
      },
      naturallyLit: false,
      exits: {},
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "northeast-cave-passage-end",
      legacyId: 37,
      name: "NE end of NE/SW cave passage",
      description: "You are at the northeast end of a northeast/southwest passageway. Stairs lead up out of sight.",
      region: "Lower Cave",
      layout: {
        x: 14,
        y: 4,
      },
      naturallyLit: false,
      exits: {
        southwest: "cave-junction",
        up: "bedroom",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "cave-junction",
      legacyId: 38,
      name: "NE/SW-E/W junction",
      description: "You are at the junction of northeast/southwest and east/west passages.",
      region: "Lower Cave",
      layout: {
        x: 13,
        y: 5,
      },
      naturallyLit: false,
      exits: {
        east: "east-end-cave-passage",
        west: "west-end-cave-passage",
        northeast: "northeast-cave-passage-end",
        southwest: "southwest-cave-passage-end",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "southwest-cave-passage-end",
      legacyId: 39,
      name: "SW end of NE/SW cave passage",
      description: "You are at the southwest end of a northeast/southwest passageway.",
      region: "Lower Cave",
      layout: {
        x: 12,
        y: 6,
      },
      naturallyLit: false,
      exits: {
        northeast: "cave-junction",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "east-end-cave-passage",
      legacyId: 40,
      name: "East end of E/W cave passage",
      description: "You are at the east end of an east/west passage. Stairs lead up to a room above.",
      region: "Lower Cave",
      layout: {
        x: 15,
        y: 5,
      },
      naturallyLit: false,
      exits: {
        west: "cave-junction",
        up: "horseshoe-boulder-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "west-end-cave-passage",
      legacyId: 41,
      name: "West end of E/W cave passage",
      description: "You are at the west end of an east/west passage. A hole leads down out of sight.",
      region: "Lower Cave",
      layout: {
        x: 12,
        y: 5,
      },
      naturallyLit: false,
      exits: {
        east: "cave-junction",
        down: "empty-cave-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "horseshoe-boulder-room",
      legacyId: 42,
      name: "Horseshoe boulder room",
      description: "You are in a bare room with a horseshoe-shaped boulder in the center. Stairs lead down from here.",
      region: "Lower Cave",
      layout: {
        x: 15,
        y: 4,
      },
      naturallyLit: false,
      exits: {
        down: "east-end-cave-passage",
      },
      conditionalExits: [],
      scenery: ["boulder"],
    },
    {
      id: "empty-cave-room",
      legacyId: 43,
      name: "Empty room",
      description: "You are in a completely empty room. Doors lead out to the north and east.",
      region: "Colored Cave",
      layout: {
        x: 12,
        y: 8,
      },
      naturallyLit: false,
      exits: {
        north: "blue-room",
        east: "red-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "blue-room",
      legacyId: 44,
      name: "Blue room",
      description: "You are in an empty room. The stones are painted blue. Doors lead east and south.",
      region: "Colored Cave",
      layout: {
        x: 12,
        y: 7,
      },
      naturallyLit: false,
      exits: {
        south: "empty-cave-room",
        east: "yellow-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "yellow-room",
      legacyId: 45,
      name: "Yellow room",
      description: "You are in an empty room. The stones are painted yellow. Doors lead south and west.",
      region: "Colored Cave",
      layout: {
        x: 13,
        y: 7,
      },
      naturallyLit: false,
      exits: {
        south: "red-room",
        west: "blue-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "red-room",
      legacyId: 46,
      name: "Red room",
      description: "You are in an empty room. The stones are painted red. Doors lead west and north.",
      region: "Colored Cave",
      layout: {
        x: 13,
        y: 8,
      },
      naturallyLit: false,
      exits: {
        north: "yellow-room",
        west: "empty-cave-room",
      },
      conditionalExits: ["down"],
      scenery: [],
    },
    {
      id: "long-hallway-middle",
      legacyId: 47,
      name: "Long N/S hallway",
      description: "You are in the middle of a long north/south hallway.",
      region: "Deep Cave",
      layout: {
        x: 17,
        y: 9,
      },
      naturallyLit: false,
      exits: {
        north: "long-hallway-three-quarter-north",
        south: "long-hallway-three-quarter-south",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "long-hallway-three-quarter-north",
      legacyId: 48,
      name: "3/4 north",
      description: "You are three quarters of the way towards the north end of a long north/south hallway.",
      region: "Deep Cave",
      layout: {
        x: 17,
        y: 8,
      },
      naturallyLit: false,
      exits: {
        north: "north-end-long-hallway",
        south: "long-hallway-middle",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "north-end-long-hallway",
      legacyId: 49,
      name: "North end of long hallway",
      description: "You are at the north end of a long north/south hallway. Stairs lead upwards.",
      region: "Deep Cave",
      layout: {
        x: 17,
        y: 7,
      },
      naturallyLit: false,
      exits: {
        south: "long-hallway-three-quarter-north",
        up: "stair-landing",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "long-hallway-three-quarter-south",
      legacyId: 50,
      name: "3/4 south",
      description: "You are three quarters of the way towards the south end of a long north/south hallway.",
      region: "Deep Cave",
      layout: {
        x: 17,
        y: 10,
      },
      naturallyLit: false,
      exits: {
        north: "long-hallway-middle",
        south: "south-end-long-hallway",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "south-end-long-hallway",
      legacyId: 51,
      name: "South end of long hallway",
      description: "You are at the south end of a long north/south hallway. There is a hole to the south.",
      region: "Deep Cave",
      layout: {
        x: 17,
        y: 11,
      },
      naturallyLit: false,
      exits: {
        north: "long-hallway-three-quarter-south",
        south: "pc-area",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "stair-landing",
      legacyId: 52,
      name: "Stair landing",
      description: "You are at a landing in a stairwell which continues up and down.",
      region: "Deep Cave",
      layout: {
        x: 16,
        y: 7,
      },
      naturallyLit: false,
      exits: {
        up: "staircase",
        down: "north-end-long-hallway",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "staircase",
      legacyId: 53,
      name: "Up/down staircase",
      description: "You are at the continuation of an up/down staircase.",
      region: "Deep Cave",
      layout: {
        x: 15,
        y: 7,
      },
      naturallyLit: false,
      exits: {
        up: "top-of-staircase",
        down: "stair-landing",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "top-of-staircase",
      legacyId: 54,
      name: "Top of staircase",
      description: "You are at the top of a staircase leading down. A crawlway leads to the northeast.",
      region: "Deep Cave",
      layout: {
        x: 14,
        y: 7,
      },
      naturallyLit: false,
      exits: {
        northeast: "northeast-crawlway",
        down: "staircase",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "northeast-crawlway",
      legacyId: 55,
      name: "NE crawlway",
      description: "You are in a crawlway that leads northeast or southwest.",
      region: "Deep Cave",
      layout: {
        x: 15,
        y: 6,
      },
      naturallyLit: false,
      exits: {
        northeast: "small-crawlspace",
        southwest: "top-of-staircase",
        out: "top-of-staircase",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "small-crawlspace",
      legacyId: 56,
      name: "Small crawlspace",
      description: "You are in a small crawlspace. There is a hole in the ground and a passage back to the southwest.",
      region: "Deep Cave",
      layout: {
        x: 16,
        y: 5,
      },
      naturallyLit: false,
      exits: {
        southwest: "northeast-crawlway",
        down: "cave-north-south-west-junction",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "gamma-computing-center",
      legacyId: 57,
      name: "Gamma computing center",
      description:
        "You are in the Gamma Computing Center. An IBM 3090/600s is whirring away, with an ethernet cable running from one of its units up through the ceiling. There is no console here on which you could type.",
      region: "Remote Computer",
      layout: {
        x: 8,
        y: 4,
      },
      naturallyLit: false,
      exits: {
        east: "north-end-cave-passage",
      },
      conditionalExits: [],
      scenery: ["computer", "cable"],
    },
    {
      id: "pc-area",
      legacyId: 104,
      name: "PC area",
      description:
        "You have reached a dead end. There is a PC on the floor, and a sign reads: Insert a floppy disk, then reset the PC. A hole leads north.",
      region: "PC Preparation",
      layout: {
        x: 17,
        y: 12,
      },
      naturallyLit: false,
      exits: {
        north: "south-end-long-hallway",
      },
      conditionalExits: [],
      scenery: ["pc"],
    },
    {
      id: "post-office",
      legacyId: 58,
      name: "Post office",
      description:
        "You are near the remains of a post office. A mail drop is set into the face of the building, though you cannot see where it leads. A path leads east and a road leads north.",
      region: "Town",
      layout: {
        x: -10,
        y: -3,
      },
      naturallyLit: true,
      exits: {
        north: "main-maple",
        east: "meadow",
      },
      conditionalExits: ["in", "out"],
      scenery: ["mail"],
    },
    {
      id: "main-maple",
      legacyId: 59,
      name: "Main-Maple intersection",
      description:
        "You are at the intersection of Main Street and Maple Avenue. Main Street runs north and south, and Maple Avenue runs east into the abandoned town. A road leads northwest to a gate that guards a building.",
      region: "Town",
      layout: {
        x: -10,
        y: -4,
      },
      naturallyLit: true,
      exits: {
        north: "main-oaktree",
        south: "post-office",
        east: "first-maple",
      },
      conditionalExits: ["northwest", "in", "out"],
      scenery: ["gate"],
    },
    {
      id: "main-oaktree",
      legacyId: 60,
      name: "Main-Oaktree intersection",
      description: "You are at Main Street and the west end of Oaktree Avenue.",
      region: "Town",
      layout: {
        x: -10,
        y: -5,
      },
      naturallyLit: true,
      exits: {
        north: "main-vermont",
        south: "main-maple",
        east: "first-oaktree",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "main-vermont",
      legacyId: 61,
      name: "Main-Vermont intersection",
      description: "You are at Main Street and the west end of Vermont Avenue.",
      region: "Town",
      layout: {
        x: -10,
        y: -6,
      },
      naturallyLit: true,
      exits: {
        north: "main-sycamore",
        south: "main-oaktree",
        east: "first-vermont",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "main-sycamore",
      legacyId: 62,
      name: "Main-Sycamore intersection",
      description: "You are at the north end of Main Street and the west end of Sycamore Avenue.",
      region: "Town",
      layout: {
        x: -10,
        y: -7,
      },
      naturallyLit: true,
      exits: {
        south: "main-vermont",
        east: "first-sycamore",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "first-maple",
      legacyId: 63,
      name: "First-Maple intersection",
      description: "You are at the south end of First Street at Maple Avenue.",
      region: "Town",
      layout: {
        x: -6,
        y: -4,
      },
      naturallyLit: true,
      exits: {
        north: "first-oaktree",
        east: "second-maple",
        west: "main-maple",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "first-oaktree",
      legacyId: 64,
      name: "First-Oaktree intersection",
      description: "You are at First Street and Oaktree Avenue.",
      region: "Town",
      layout: {
        x: -6,
        y: -5,
      },
      naturallyLit: true,
      exits: {
        north: "first-vermont",
        south: "first-maple",
        east: "second-oaktree",
        west: "main-oaktree",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "first-vermont",
      legacyId: 65,
      name: "First-Vermont intersection",
      description: "You are at First Street and Vermont Avenue.",
      region: "Town",
      layout: {
        x: -6,
        y: -6,
      },
      naturallyLit: true,
      exits: {
        north: "first-sycamore",
        south: "first-oaktree",
        east: "second-vermont",
        west: "main-vermont",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "first-sycamore",
      legacyId: 66,
      name: "First-Sycamore intersection",
      description: "You are at the north end of First Street at Sycamore Avenue.",
      region: "Town",
      layout: {
        x: -6,
        y: -7,
      },
      naturallyLit: true,
      exits: {
        south: "first-vermont",
        east: "second-sycamore",
        west: "main-sycamore",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "second-maple",
      legacyId: 67,
      name: "Second-Maple intersection",
      description: "You are at the south end of Second Street at Maple Avenue.",
      region: "Town",
      layout: {
        x: -2,
        y: -4,
      },
      naturallyLit: true,
      exits: {
        north: "second-oaktree",
        east: "third-maple",
        west: "first-maple",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "second-oaktree",
      legacyId: 68,
      name: "Second-Oaktree intersection",
      description: "You are at Second Street and Oaktree Avenue.",
      region: "Town",
      layout: {
        x: -2,
        y: -5,
      },
      naturallyLit: true,
      exits: {
        north: "second-vermont",
        south: "second-maple",
        east: "third-oaktree",
        west: "first-oaktree",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "second-vermont",
      legacyId: 69,
      name: "Second-Vermont intersection",
      description: "You are at Second Street and Vermont Avenue.",
      region: "Town",
      layout: {
        x: -2,
        y: -6,
      },
      naturallyLit: true,
      exits: {
        north: "second-sycamore",
        south: "second-oaktree",
        east: "third-vermont",
        west: "first-vermont",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "second-sycamore",
      legacyId: 70,
      name: "Second-Sycamore intersection",
      description: "You are at the north end of Second Street at Sycamore Avenue.",
      region: "Town",
      layout: {
        x: -2,
        y: -7,
      },
      naturallyLit: true,
      exits: {
        south: "second-vermont",
        east: "third-sycamore",
        west: "first-sycamore",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "third-maple",
      legacyId: 71,
      name: "Third-Maple intersection",
      description: "You are at the south end of Third Street at Maple Avenue.",
      region: "Town",
      layout: {
        x: 2,
        y: -4,
      },
      naturallyLit: true,
      exits: {
        north: "third-oaktree",
        east: "fourth-maple",
        west: "second-maple",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "third-oaktree",
      legacyId: 72,
      name: "Third-Oaktree intersection",
      description: "You are at Third Street and Oaktree Avenue.",
      region: "Town",
      layout: {
        x: 2,
        y: -5,
      },
      naturallyLit: true,
      exits: {
        north: "third-vermont",
        south: "third-maple",
        east: "fourth-oaktree",
        west: "second-oaktree",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "third-vermont",
      legacyId: 73,
      name: "Third-Vermont intersection",
      description: "You are at Third Street and Vermont Avenue.",
      region: "Town",
      layout: {
        x: 2,
        y: -6,
      },
      naturallyLit: true,
      exits: {
        north: "third-sycamore",
        south: "third-oaktree",
        east: "fourth-vermont",
        west: "second-vermont",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "third-sycamore",
      legacyId: 74,
      name: "Third-Sycamore intersection",
      description: "You are at the north end of Third Street at Sycamore Avenue.",
      region: "Town",
      layout: {
        x: 2,
        y: -7,
      },
      naturallyLit: true,
      exits: {
        south: "third-vermont",
        east: "fourth-sycamore",
        west: "second-sycamore",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "fourth-maple",
      legacyId: 75,
      name: "Fourth-Maple intersection",
      description: "You are at the south end of Fourth Street at Maple Avenue.",
      region: "Town",
      layout: {
        x: 6,
        y: -4,
      },
      naturallyLit: true,
      exits: {
        north: "fourth-oaktree",
        east: "fifth-maple",
        west: "third-maple",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "fourth-oaktree",
      legacyId: 76,
      name: "Fourth-Oaktree intersection",
      description: "You are at Fourth Street and Oaktree Avenue.",
      region: "Town",
      layout: {
        x: 6,
        y: -5,
      },
      naturallyLit: true,
      exits: {
        north: "fourth-vermont",
        south: "fourth-maple",
        east: "fifth-oaktree",
        west: "third-oaktree",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "fourth-vermont",
      legacyId: 77,
      name: "Fourth-Vermont intersection",
      description: "You are at Fourth Street and Vermont Avenue.",
      region: "Town",
      layout: {
        x: 6,
        y: -6,
      },
      naturallyLit: true,
      exits: {
        north: "fourth-sycamore",
        south: "fourth-oaktree",
        east: "fifth-vermont",
        west: "third-vermont",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "fourth-sycamore",
      legacyId: 78,
      name: "Fourth-Sycamore intersection",
      description: "You are at the north end of Fourth Street at Sycamore Avenue.",
      region: "Town",
      layout: {
        x: 6,
        y: -7,
      },
      naturallyLit: true,
      exits: {
        south: "fourth-vermont",
        east: "fifth-sycamore",
        west: "third-sycamore",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "fifth-maple",
      legacyId: 79,
      name: "Fifth-Maple intersection",
      description: "You are at Fifth Street and the east end of Maple Avenue.",
      region: "Town",
      layout: {
        x: 13,
        y: -4,
      },
      naturallyLit: true,
      exits: {
        north: "fifth-oaktree",
        west: "fourth-maple",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "fifth-oaktree",
      legacyId: 80,
      name: "Fifth-Oaktree intersection",
      description: "You are at Fifth Street and the east end of Oaktree Avenue. A cliff lies to the east.",
      region: "Town",
      layout: {
        x: 13,
        y: -5,
      },
      naturallyLit: true,
      exits: {
        north: "fifth-vermont",
        south: "fifth-maple",
        west: "fourth-oaktree",
      },
      conditionalExits: ["east", "in", "out"],
      scenery: ["cliff"],
    },
    {
      id: "fifth-vermont",
      legacyId: 81,
      name: "Fifth-Vermont intersection",
      description: "You are at Fifth Street and the east end of Vermont Avenue.",
      region: "Town",
      layout: {
        x: 13,
        y: -6,
      },
      naturallyLit: true,
      exits: {
        north: "fifth-sycamore",
        south: "fifth-oaktree",
        west: "fourth-vermont",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "fifth-sycamore",
      legacyId: 82,
      name: "Fifth-Sycamore intersection",
      description: "You are at Fifth Street and the east end of Sycamore Avenue.",
      region: "Town",
      layout: {
        x: 13,
        y: -7,
      },
      naturallyLit: true,
      exits: {
        south: "fifth-vermont",
        west: "fourth-sycamore",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "museum-entrance",
      legacyId: 83,
      name: "Museum entrance",
      description: "You are in front of the Museum of Natural History. A door leads north and a road goes southeast.",
      region: "Town",
      layout: {
        x: -14,
        y: -5,
      },
      naturallyLit: true,
      exits: {
        north: "museum-lobby",
        southeast: "main-maple",
      },
      conditionalExits: ["in", "out"],
      scenery: [],
    },
    {
      id: "museum-lobby",
      legacyId: 84,
      name: "Museum lobby",
      description:
        "You are in the main lobby of the Museum of Natural History. A huge dinosaur skeleton fills the center. Doors lead south and east.",
      region: "Museum",
      layout: {
        x: -14,
        y: -6,
      },
      naturallyLit: false,
      exits: {
        south: "museum-entrance",
        east: "geological-display",
      },
      conditionalExits: [],
      scenery: ["skeleton"],
    },
    {
      id: "geological-display",
      legacyId: 85,
      name: "Geological display",
      description:
        "You are in the geological display. All of the objects that used to be on display are missing. There are rooms to the north, east, and west.",
      region: "Museum",
      layout: {
        x: -13,
        y: -6,
      },
      naturallyLit: false,
      exits: {
        north: "marine-life-area",
        east: "maintenance-room",
        west: "museum-lobby",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "marine-life-area",
      legacyId: 86,
      name: "Marine life area",
      description:
        "You are in the marine life area. The room is filled with tanks of dead fish that appear to have starved. Doors lead south and east.",
      region: "Museum",
      layout: {
        x: -13,
        y: -7,
      },
      naturallyLit: false,
      exits: {
        south: "geological-display",
        east: "classroom",
      },
      conditionalExits: [],
      scenery: ["fish", "tanks"],
    },
    {
      id: "maintenance-room",
      legacyId: 87,
      name: "Maintenance room",
      description:
        "You are in a museum maintenance room. There is a switch on the wall labeled 'BL'. Doors lead west and north.",
      region: "Museum",
      layout: {
        x: -12,
        y: -6,
      },
      naturallyLit: false,
      exits: {
        north: "classroom",
        west: "geological-display",
      },
      conditionalExits: [],
      scenery: ["switch"],
    },
    {
      id: "classroom",
      legacyId: 88,
      name: "Classroom",
      description:
        "You are in a classroom where school children were taught about natural history. On the blackboard is written: No children allowed downstairs. There is a door to the east marked exit, and another door to the west.",
      region: "Museum",
      layout: {
        x: -12,
        y: -7,
      },
      naturallyLit: false,
      exits: {
        south: "maintenance-room",
        west: "marine-life-area",
      },
      conditionalExits: ["east"],
      scenery: ["blackboard"],
    },
    {
      id: "vermont-station",
      legacyId: 89,
      name: "Vermont station",
      description: "You are at the Vermont Street subway station. A train is waiting.",
      region: "Subway",
      layout: {
        x: -11,
        y: -3,
      },
      naturallyLit: false,
      exits: {},
      conditionalExits: ["in"],
      scenery: ["train"],
    },
    {
      id: "museum-station",
      legacyId: 90,
      name: "Museum station",
      description: "You are at the Museum subway stop. A passage leads north.",
      region: "Subway",
      layout: {
        x: -11,
        y: -4,
      },
      naturallyLit: false,
      exits: {
        north: "north-south-tunnel",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "north-south-tunnel",
      legacyId: 91,
      name: "N/S tunnel",
      description: "You are in a north/south tunnel.",
      region: "Subway",
      layout: {
        x: -11,
        y: -5,
      },
      naturallyLit: false,
      exits: {
        north: "north-end-tunnel",
        south: "museum-station",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "north-end-tunnel",
      legacyId: 92,
      name: "North end of N/S tunnel",
      description: "You are at the north end of the tunnel. Stairs lead up and down beside a garbage disposal.",
      region: "Subway",
      layout: {
        x: -11,
        y: -6,
      },
      naturallyLit: false,
      exits: {
        south: "north-south-tunnel",
        up: "top-subway-stairs",
        down: "bottom-subway-stairs",
      },
      conditionalExits: [],
      scenery: ["disposal"],
    },
    {
      id: "top-subway-stairs",
      legacyId: 93,
      name: "Top of subway stairs",
      description: "You are at the top of stairs near the subway station. There is a door to the west.",
      region: "Subway",
      layout: {
        x: -11,
        y: -7,
      },
      naturallyLit: false,
      exits: {
        west: "classroom",
        down: "north-end-tunnel",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "bottom-subway-stairs",
      legacyId: 94,
      name: "Bottom of subway stairs",
      description: "You are at the bottom of stairs near the subway station. A room is to the northeast.",
      region: "Endgame Approach",
      layout: {
        x: -8,
        y: -5,
      },
      naturallyLit: false,
      exits: {
        northeast: "endgame-computer-room",
        up: "north-end-tunnel",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "endgame-computer-room",
      legacyId: 95,
      name: "Endgame computer room",
      description:
        "You are in another computer room. A computer larger than any you have ever seen fills the room. A sign on the machine reads: This machine's name is 'endgame'. There is no console here on which you could type. The exit is to the southwest.",
      region: "Endgame Approach",
      layout: {
        x: -7,
        y: -6,
      },
      naturallyLit: false,
      exits: {
        southwest: "bottom-subway-stairs",
      },
      conditionalExits: [],
      scenery: ["computer"],
    },
    {
      id: "endgame-hallway-one",
      legacyId: 96,
      name: "Endgame N/S hallway",
      description: "You are in a north/south hallway.",
      region: "Endgame",
      layout: { x: 80, y: 0 },
      naturallyLit: false,
      exits: {
        north: "question-room-one",
        south: "treasure-room",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "question-room-one",
      legacyId: 97,
      name: "Question room 1",
      description:
        "You have reached a question room. You must answer a question correctly in order to get by. Use the answer choices below the question.",
      region: "Endgame",
      layout: { x: 80, y: -1 },
      naturallyLit: false,
      exits: {},
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "endgame-hallway-two",
      legacyId: 98,
      name: "Endgame N/S hallway",
      description: "You are in a north/south hallway.",
      region: "Endgame",
      layout: { x: 80, y: -2 },
      naturallyLit: false,
      exits: {
        north: "question-room-two",
        south: "question-room-one",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "question-room-two",
      legacyId: 99,
      name: "Question room 2",
      description: "You are in the second question room. Answer correctly to continue to the next hallway.",
      region: "Endgame",
      layout: { x: 80, y: -3 },
      naturallyLit: false,
      exits: {},
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "endgame-hallway-three",
      legacyId: 100,
      name: "Endgame N/S hallway",
      description: "You are in another north/south hallway.",
      region: "Endgame",
      layout: { x: 80, y: -4 },
      naturallyLit: false,
      exits: {
        north: "question-room-three",
        south: "question-room-two",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "question-room-three",
      legacyId: 101,
      name: "Question room 3",
      description: "You are in the third question room. Answer correctly to reach the endgame treasure room.",
      region: "Endgame",
      layout: { x: 80, y: -5 },
      naturallyLit: false,
      exits: {},
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "endgame-treasure-room",
      legacyId: 102,
      name: "Endgame treasure room",
      description: "A hallway leads south, and the winner's door leads north.",
      region: "Endgame",
      layout: { x: 80, y: -6 },
      naturallyLit: false,
      exits: {
        north: "winners-room",
        south: "question-room-three",
      },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "winners-room",
      legacyId: 103,
      name: "Winner's room",
      description: "You are in the winner's room. A door leads back south.",
      region: "Endgame",
      layout: { x: 80, y: -7 },
      naturallyLit: false,
      exits: { south: "endgame-treasure-room" },
      conditionalExits: [],
      scenery: [],
    },
  ];

  // src/data.ts
  var roomIds = /* @__PURE__ */ new Set([
    "treasure-room",
    "dead-end",
    "dirt-road",
    "fork",
    "northeast-road",
    "building-front",
    "southeast-road",
    "bear-hangout",
    "old-building-hallway",
    "mailroom",
    "computer-room",
    "meadow",
    "receiving-room",
    "northbound-hallway",
    "sauna",
    "hallway-end",
    "weight-room",
    "maze-button-room",
    "maze-northwest",
    "maze-thirsty",
    "maze-twenty",
    "maze-daze",
    "maze-cabbage",
    "reception-area",
    "health-club-front",
    "lakefront-north",
    "lakefront-south",
    "hidden-area",
    "cave-entrance",
    "misty-room",
    "cave-east-west-passage",
    "cave-north-south-west-junction",
    "north-end-cave-passage",
    "south-end-cave-passage",
    "bedroom",
    "bathroom",
    "urinal-room",
    "northeast-cave-passage-end",
    "cave-junction",
    "southwest-cave-passage-end",
    "east-end-cave-passage",
    "west-end-cave-passage",
    "horseshoe-boulder-room",
    "empty-cave-room",
    "blue-room",
    "yellow-room",
    "red-room",
    "long-hallway-middle",
    "long-hallway-three-quarter-north",
    "north-end-long-hallway",
    "long-hallway-three-quarter-south",
    "south-end-long-hallway",
    "stair-landing",
    "staircase",
    "top-of-staircase",
    "northeast-crawlway",
    "small-crawlspace",
    "gamma-computing-center",
    "pc-area",
    "post-office",
    "main-maple",
    "main-oaktree",
    "main-vermont",
    "main-sycamore",
    "first-maple",
    "first-oaktree",
    "first-vermont",
    "first-sycamore",
    "second-maple",
    "second-oaktree",
    "second-vermont",
    "second-sycamore",
    "third-maple",
    "third-oaktree",
    "third-vermont",
    "third-sycamore",
    "fourth-maple",
    "fourth-oaktree",
    "fourth-vermont",
    "fourth-sycamore",
    "fifth-maple",
    "fifth-oaktree",
    "fifth-vermont",
    "fifth-sycamore",
    "museum-entrance",
    "museum-lobby",
    "geological-display",
    "marine-life-area",
    "maintenance-room",
    "classroom",
    "vermont-station",
    "museum-station",
    "north-south-tunnel",
    "north-end-tunnel",
    "top-subway-stairs",
    "bottom-subway-stairs",
    "endgame-computer-room",
    "endgame-hallway-one",
    "question-room-one",
    "endgame-hallway-two",
    "question-room-two",
    "endgame-hallway-three",
    "question-room-three",
    "endgame-treasure-room",
    "winners-room",
  ]);
  var itemIds = /* @__PURE__ */ new Set([
    "shovel",
    "lamp",
    "cpu",
    "food",
    "key",
    "paper",
    "rms",
    "diamond",
    "gold",
    "weight",
    "life-preserver",
    "silver",
    "license",
    "platinum",
    "towel",
    "axe",
    "emerald",
    "floppy",
    "coins",
    "egg",
    "jar",
    "bone",
    "nitric",
    "glycerine",
    "ruby",
    "amethyst",
    "mona",
    "bill",
    "boulder",
    "trees",
    "coconuts",
    "bear",
    "protoplasm",
    "soft-ground",
    "bins",
    "computer",
    "dial",
    "ladder",
    "button",
    "lake",
    "chute",
    "painting",
    "bed",
    "urinal",
    "urine",
    "pipes",
    "box",
    "cable",
    "pc",
    "mail",
    "bus",
    "cliff",
    "skeleton",
    "fish",
    "tanks",
    "switch",
    "blackboard",
    "train",
    "disposal",
    "gate",
  ]);
  var directions = /* @__PURE__ */ new Set([
    "north",
    "south",
    "east",
    "west",
    "northeast",
    "southeast",
    "northwest",
    "southwest",
    "up",
    "down",
    "in",
    "out",
  ]);
  var symbolIds = /* @__PURE__ */ new Set(["player", "location", "connection"]);
  var clueIds = /* @__PURE__ */ new Set([
    "pokey-name",
    "vax-login",
    "mailroom-names",
    "paper-password",
    "cave-dream",
    "towel-character",
    "shovel-price",
    "rms-author",
    "cpu-memory",
    "bus-company",
    "bear-type",
    "weight-pounds",
    "treasure-chute",
    "treasure-places",
    "pc-instructions",
    "dos-combination",
    "bone-writing",
    "museum-gate",
    "classroom-rule",
    "key-upgrade",
    "network-protocol",
    "ftp-identity",
    "dug-cpu",
    "dug-platinum",
    "state-street",
    "subway-street",
    "town-corners",
    "endgame-name",
  ]);
  var clueRuleIds = /* @__PURE__ */ new Set([
    "combination-known",
    "logged-in",
    "ftp-connected",
    "fork-dug",
    "horseshoe-dug",
    "treasure-locations-visited",
    "town-explored",
  ]);
  var itemCategoryIds = /* @__PURE__ */ new Set(["treasure", "tool", "container", "clue", "hazard", "scenery"]);
  var regionAtmosphereIds = /* @__PURE__ */ new Set(["outdoors", "building", "cave", "town", "museum", "endgame"]);
  var exitStateIds = /* @__PURE__ */ new Set(["available", "blocked"]);
  var itemCategoryDefinitions = expectArray(
    ui_classification_default.itemCategories,
    "ui-classification.itemCategories",
  ).map((category, index) => parseItemCategory(category, index));
  var itemCategoryByItemId = new Map(
    itemCategoryDefinitions.flatMap((category) => category.itemIds.map((itemId) => [itemId, category])),
  );
  var roomDefinitions = rooms_default.map((room, index) => parseRoom(room, index));
  var itemDefinitions = items_default.map((item, index) => {
    const parsed = parseItem(item, index);
    const category = itemCategoryByItemId.get(parsed.id);
    if (category === void 0) {
      throw new Error(`Item "${parsed.id}" is missing a UI category.`);
    }
    return { ...parsed, category: category.id };
  });
  var symbolDefinitions = ui_symbols_default.map((symbol, index) => parseSymbol(symbol, index));
  var exitStateDefinitions = expectArray(ui_classification_default.exitStates, "ui-classification.exitStates").map(
    (state2, index) => parseExitState(state2, index),
  );
  var regionAtmosphereDefinitions = expectArray(
    ui_classification_default.regionAtmospheres,
    "ui-classification.regionAtmospheres",
  ).map((atmosphere, index) => parseRegionAtmosphere(atmosphere, index));
  var regionAtmosphereByRegion = new Map(
    regionAtmosphereDefinitions.flatMap((atmosphere) => atmosphere.regions.map((region) => [region, atmosphere.id])),
  );
  var gameMessages = messages_default;
  var questionDefinitions = questions_default.map((question, index) => parseQuestion(question, index));
  var clueDefinitions = clues_default.map((clue, index) => parseClue(clue, index));
  var unixCommandDefinitions = unix_default.map((command, index) =>
    parseModeCommand(command, `unix-commands[${String(index)}]`),
  );
  var ftpCommandDefinitions = ftp_default.map((command, index) =>
    parseModeCommand(command, `ftp-commands[${String(index)}]`),
  );
  var dosCommandDefinitions = dos_default.map((command, index) =>
    parseModeCommand(command, `dos-commands[${String(index)}]`),
  );
  var initialGameState = parseInitialState(initial_state_default);
  validateResources();
  var roomsById = new Map(roomDefinitions.map((room) => [room.id, room]));
  var itemsById = new Map(itemDefinitions.map((item) => [item.id, item]));
  var itemsByAlias = new Map(itemDefinitions.flatMap((item) => item.aliases.map((alias) => [alias, item])));
  function validateResources() {
    assertUnique(
      roomDefinitions.map((room) => room.id),
      "room",
    );
    assertUnique(
      itemDefinitions.map((item) => item.id),
      "item",
    );
    assertUnique(
      symbolDefinitions.map((symbol) => symbol.id),
      "symbol",
    );
    assertUnique(
      unixCommandDefinitions.map((command) => command.id),
      "Unix command",
    );
    assertUnique(
      ftpCommandDefinitions.map((command) => command.id),
      "FTP command",
    );
    assertUnique(
      dosCommandDefinitions.map((command) => command.id),
      "DOS command",
    );
    assertUnique(
      questionDefinitions.map((question) => question.id),
      "endgame question",
    );
    assertUnique(
      itemCategoryDefinitions.map((category) => category.id),
      "item category",
    );
    assertUnique(
      exitStateDefinitions.map((state2) => state2.id),
      "exit state",
    );
    assertUnique(
      regionAtmosphereDefinitions.map((atmosphere) => atmosphere.id),
      "region atmosphere",
    );
    assertUnique(
      clueDefinitions.map((clue) => clue.id),
      "clue",
    );
    assertUnique(
      roomDefinitions.map((room) => room.legacyId.toString()),
      "room legacy",
    );
    assertUnique(
      itemDefinitions.map((item) => item.legacyId.toString()),
      "item legacy",
    );
    assertUnique(
      itemDefinitions.flatMap((item) => item.aliases),
      "item alias",
    );
    assertCompleteIds(
      roomDefinitions.map((room) => room.id),
      roomIds,
      "room",
    );
    assertCompleteIds(
      itemDefinitions.map((item) => item.id),
      itemIds,
      "item",
    );
    assertCompleteIds(
      symbolDefinitions.map((symbol) => symbol.id),
      symbolIds,
      "symbol",
    );
    assertCompleteIds(
      itemCategoryDefinitions.map((category) => category.id),
      itemCategoryIds,
      "item category",
    );
    assertCompleteIds(
      exitStateDefinitions.map((state2) => state2.id),
      exitStateIds,
      "exit state",
    );
    assertCompleteIds(
      regionAtmosphereDefinitions.map((atmosphere) => atmosphere.id),
      regionAtmosphereIds,
      "region atmosphere",
    );
    assertCompleteIds(
      clueDefinitions.map((clue) => clue.id),
      clueIds,
      "clue",
    );
    const itemDefinitionsById = new Map(itemDefinitions.map((item) => [item.id, item]));
    const categorizedItemIds = itemCategoryDefinitions.flatMap((category) => category.itemIds);
    assertUnique(categorizedItemIds, "item category assignment");
    assertCompleteIds(categorizedItemIds, itemIds, "categorized item");
    const themedRegions = regionAtmosphereDefinitions.flatMap((atmosphere) => atmosphere.regions);
    assertUnique(themedRegions, "region atmosphere assignment");
    const roomRegions = new Set(roomDefinitions.map((room) => room.region));
    assertCompleteIds(themedRegions, roomRegions, "themed region");
    const layoutPositions = /* @__PURE__ */ new Set();
    for (const room of roomDefinitions) {
      if (!roomIds.has(room.id)) {
        throw new Error(`Unknown room ID "${room.id}".`);
      }
      if (!Number.isInteger(room.legacyId)) {
        throw new Error(`Room "${room.id}" has a non-integer legacy ID.`);
      }
      if (!Number.isInteger(room.layout.x) || !Number.isInteger(room.layout.y)) {
        throw new Error(`Room "${room.id}" has a non-integer layout coordinate.`);
      }
      const position = `${String(room.layout.x)},${String(room.layout.y)}`;
      if (layoutPositions.has(position)) {
        throw new Error(`Duplicate room layout coordinate "${position}".`);
      }
      layoutPositions.add(position);
      for (const [direction, destination] of Object.entries(room.exits)) {
        if (!directions.has(direction) || !roomIds.has(destination)) {
          throw new Error(`Invalid exit from "${room.id}" to "${destination}".`);
        }
        const destinationRoom = roomDefinitions.find((candidate) => candidate.id === destination);
        if (destinationRoom === void 0) {
          throw new Error(`Exit from "${room.id}" references missing room "${destination}".`);
        }
      }
      assertUnique(room.conditionalExits, `conditional exit in "${room.id}"`);
      for (const direction of room.conditionalExits) {
        if (room.exits[direction] !== void 0) {
          throw new Error(`Room "${room.id}" defines "${direction}" twice.`);
        }
      }
      assertUnique(room.scenery, `scenery in "${room.id}"`);
      for (const objectId of room.scenery) {
        if (!itemIds.has(objectId)) {
          throw new Error(`Room "${room.id}" references unknown scenery "${objectId}".`);
        }
        if (itemDefinitionsById.get(objectId)?.portable !== false) {
          throw new Error(`Room "${room.id}" defines portable scenery "${objectId}".`);
        }
      }
    }
    assertUnique(
      itemDefinitions.flatMap((item) => (item.unixFile === null ? [] : [item.unixFile])),
      "Unix item filename",
    );
    for (const item of itemDefinitions) {
      if (item.aliases.length === 0) {
        throw new Error(`Item "${item.id}" must define at least one alias.`);
      }
      if (item.portable && (item.unixFile === null || !/^[a-z0-9-]+\.o$/.test(item.unixFile))) {
        throw new Error(`Portable item "${item.id}" must define a valid Unix filename.`);
      }
      if (!item.portable && item.unixFile !== null) {
        throw new Error(`Non-portable item "${item.id}" must not define a Unix filename.`);
      }
      if (!Number.isInteger(item.weight) || item.weight < 0) {
        throw new Error(`Item "${item.id}" has an invalid weight.`);
      }
      if (!Number.isInteger(item.maximumCopies) || item.maximumCopies <= 0) {
        throw new Error(`Item "${item.id}" has an invalid copy limit.`);
      }
      if (!Number.isInteger(item.points) || item.points < 0) {
        throw new Error(`Item "${item.id}" has invalid points.`);
      }
      if (!Number.isInteger(item.legacyId)) {
        throw new Error(`Item "${item.id}" has a non-integer legacy ID.`);
      }
    }
    if (!roomIds.has(initialGameState.currentRoom)) {
      throw new Error(`Initial room "${initialGameState.currentRoom}" does not exist.`);
    }
    if (!Number.isInteger(initialGameState.turn) || initialGameState.turn < 0) {
      throw new Error("Initial turn must be a non-negative integer.");
    }
    if (!Number.isInteger(initialGameState.score) || initialGameState.score < 0 || initialGameState.score > 90) {
      throw new Error("Initial score must be an integer between 0 and 90.");
    }
    if (!Number.isInteger(initialGameState.capacity) || initialGameState.capacity <= 0) {
      throw new Error("Initial capacity must be a positive integer.");
    }
    if (
      !Number.isInteger(initialGameState.saunaLevel) ||
      initialGameState.saunaLevel < 0 ||
      initialGameState.saunaLevel > 4
    ) {
      throw new Error("Initial sauna level must be an integer between 0 and 4.");
    }
    if (!Number.isInteger(initialGameState.keyLevel) || initialGameState.keyLevel < 0) {
      throw new Error("Initial key level must be a non-negative integer.");
    }
    if (
      !Number.isInteger(initialGameState.combination) ||
      initialGameState.combination < 100 ||
      initialGameState.combination > 999
    ) {
      throw new Error("Initial combination must be an integer between 100 and 999.");
    }
    for (const itemId of initialGameState.inventory) {
      if (!itemIds.has(itemId)) {
        throw new Error(`Initial inventory references unknown item "${itemId}".`);
      }
      if (itemDefinitionsById.get(itemId)?.portable !== true) {
        throw new Error(`Initial inventory includes non-portable item "${itemId}".`);
      }
    }
    const initialPlacements = [...initialGameState.inventory];
    for (const roomId of roomIds) {
      const itemsInRoom = initialGameState.roomObjects[roomId];
      const diggableItems = initialGameState.diggables[roomId];
      for (const itemId of [...itemsInRoom, ...(diggableItems ?? [])]) {
        if (!itemIds.has(itemId)) {
          throw new Error(`Room "${roomId}" references unknown item "${itemId}".`);
        }
      }
      for (const itemId of diggableItems ?? []) {
        if (itemDefinitionsById.get(itemId)?.portable !== true) {
          throw new Error(`Diggable in "${roomId}" includes non-portable item "${itemId}".`);
        }
      }
      for (const itemId of itemsInRoom) {
        const room = roomDefinitions.find((definition) => definition.id === roomId);
        if (room?.scenery.includes(itemId)) {
          throw new Error(`Room "${roomId}" places scenery "${itemId}" in mutable objects.`);
        }
      }
      initialPlacements.push(...itemsInRoom, ...(diggableItems ?? []));
    }
    const placementCounts = /* @__PURE__ */ new Map();
    for (const itemId of initialPlacements) {
      placementCounts.set(itemId, (placementCounts.get(itemId) ?? 0) + 1);
    }
    for (const [itemId, count] of placementCounts) {
      const maximumCopies = itemDefinitionsById.get(itemId)?.maximumCopies;
      if (maximumCopies === void 0 || count > maximumCopies) {
        throw new Error(`Initial item "${itemId}" exceeds its copy limit.`);
      }
    }
  }
  function assertUnique(values, kind) {
    if (new Set(values).size !== values.length) {
      throw new Error(`Duplicate ${kind}.`);
    }
  }
  function assertCompleteIds(values, expected, kind) {
    for (const expectedId of expected) {
      if (!values.includes(expectedId)) {
        throw new Error(`Missing ${kind} "${expectedId}".`);
      }
    }
  }
  function parseRoom(value, index) {
    const path = `rooms[${String(index)}]`;
    const room = expectRecord(value, path);
    const layout = expectRecord(room["layout"], `${path}.layout`);
    const exits = expectRecord(room["exits"], `${path}.exits`);
    const parsedExits = {};
    for (const [direction, destination] of Object.entries(exits)) {
      if (!isDirection(direction)) {
        throw new Error(`${path}.exits contains invalid direction "${direction}".`);
      }
      parsedExits[direction] = expectRoomId(destination, `${path}.exits.${direction}`);
    }
    return {
      id: expectRoomId(room["id"], `${path}.id`),
      legacyId: expectNumber(room["legacyId"], `${path}.legacyId`),
      name: expectString(room["name"], `${path}.name`),
      description: expectString(room["description"], `${path}.description`),
      region: expectString(room["region"], `${path}.region`),
      naturallyLit: expectBoolean(room["naturallyLit"], `${path}.naturallyLit`),
      layout: {
        x: expectNumber(layout["x"], `${path}.layout.x`),
        y: expectNumber(layout["y"], `${path}.layout.y`),
      },
      exits: parsedExits,
      conditionalExits: expectArray(room["conditionalExits"], `${path}.conditionalExits`).map(
        (direction, exitIndex) => {
          const parsedDirection = expectString(direction, `${path}.conditionalExits[${String(exitIndex)}]`);
          if (!isDirection(parsedDirection)) {
            throw new Error(`${path}.conditionalExits contains invalid direction.`);
          }
          return parsedDirection;
        },
      ),
      scenery: expectArray(room["scenery"], `${path}.scenery`).map((itemId, itemIndex) =>
        expectItemId(itemId, `${path}.scenery[${String(itemIndex)}]`),
      ),
    };
  }
  function parseItem(value, index) {
    const path = `items[${String(index)}]`;
    const item = expectRecord(value, path);
    return {
      id: expectItemId(item["id"], `${path}.id`),
      legacyId: expectNumber(item["legacyId"], `${path}.legacyId`),
      name: expectString(item["name"], `${path}.name`),
      glyph: expectString(item["glyph"], `${path}.glyph`),
      weight: expectNumber(item["weight"], `${path}.weight`),
      maximumCopies: expectNumber(item["maximumCopies"], `${path}.maximumCopies`),
      points: expectNumber(item["points"], `${path}.points`),
      portable: expectBoolean(item["portable"], `${path}.portable`),
      unixFile: item["unixFile"] === null ? null : expectString(item["unixFile"], `${path}.unixFile`),
      aliases: expectArray(item["aliases"], `${path}.aliases`).map((alias, aliasIndex) =>
        expectString(alias, `${path}.aliases[${String(aliasIndex)}]`),
      ),
      examination: expectString(item["examination"], `${path}.examination`),
    };
  }
  function parseItemCategory(value, index) {
    const path = `ui-classification.itemCategories[${String(index)}]`;
    const category = expectRecord(value, path);
    const id = expectString(category["id"], `${path}.id`);
    if (!itemCategoryIds.has(id)) {
      throw new Error(`${path}.id references an unknown item category.`);
    }
    return {
      id,
      glyph: expectString(category["glyph"], `${path}.glyph`),
      label: expectString(category["label"], `${path}.label`),
      itemIds: expectArray(category["itemIds"], `${path}.itemIds`).map((itemId, itemIndex) =>
        expectItemId(itemId, `${path}.itemIds[${String(itemIndex)}]`),
      ),
    };
  }
  function parseExitState(value, index) {
    const path = `ui-classification.exitStates[${String(index)}]`;
    const state2 = expectRecord(value, path);
    const id = expectString(state2["id"], `${path}.id`);
    if (!exitStateIds.has(id)) {
      throw new Error(`${path}.id references an unknown exit state.`);
    }
    return {
      id,
      glyph: expectString(state2["glyph"], `${path}.glyph`),
      label: expectString(state2["label"], `${path}.label`),
    };
  }
  function parseRegionAtmosphere(value, index) {
    const path = `ui-classification.regionAtmospheres[${String(index)}]`;
    const atmosphere = expectRecord(value, path);
    const id = expectString(atmosphere["id"], `${path}.id`);
    if (!regionAtmosphereIds.has(id)) {
      throw new Error(`${path}.id references an unknown region atmosphere.`);
    }
    return {
      id,
      regions: expectArray(atmosphere["regions"], `${path}.regions`).map((region, regionIndex) =>
        expectString(region, `${path}.regions[${String(regionIndex)}]`),
      ),
    };
  }
  function parseSymbol(value, index) {
    const path = `symbols[${String(index)}]`;
    const symbol = expectRecord(value, path);
    return {
      id: expectString(symbol["id"], `${path}.id`),
      glyph: expectString(symbol["glyph"], `${path}.glyph`),
      label: expectString(symbol["label"], `${path}.label`),
    };
  }
  function parseModeCommand(value, path) {
    const command = expectRecord(value, path);
    return {
      id: expectString(command["id"], `${path}.id`),
      label: expectString(command["label"], `${path}.label`),
      aliases: expectArray(command["aliases"], `${path}.aliases`).map((alias, index) =>
        expectString(alias, `${path}.aliases[${String(index)}]`),
      ),
      handlerId: expectString(command["handlerId"], `${path}.handlerId`),
    };
  }
  function parseQuestion(value, index) {
    const path = `questions[${String(index)}]`;
    const question = expectRecord(value, path);
    const answers = expectArray(question["answers"], `${path}.answers`).map((answer, answerIndex) =>
      expectString(answer, `${path}.answers[${String(answerIndex)}]`),
    );
    const choices = expectArray(question["choices"], `${path}.choices`).map((choice, choiceIndex) =>
      expectString(choice, `${path}.choices[${String(choiceIndex)}]`),
    );
    if (answers.length === 0 || choices.length === 0 || !choices.some((choice) => answers.includes(choice))) {
      throw new Error(`${path} must contain a valid correct choice.`);
    }
    return {
      id: expectString(question["id"], `${path}.id`),
      question: expectString(question["question"], `${path}.question`),
      answers,
      choices,
    };
  }
  function parseClue(value, index) {
    const path = `clues[${String(index)}]`;
    const clue = expectRecord(value, path);
    const id = expectString(clue["id"], `${path}.id`);
    if (!clueIds.has(id)) {
      throw new Error(`${path}.id references an unknown clue.`);
    }
    const triggers = expectArray(clue["triggers"], `${path}.triggers`);
    if (triggers.length === 0) {
      throw new Error(`${path}.triggers must not be empty.`);
    }
    return {
      id,
      title: expectString(clue["title"], `${path}.title`),
      text: expectString(clue["text"], `${path}.text`),
      triggers: triggers.map((value2, triggerIndex) =>
        parseClueTrigger(value2, `${path}.triggers[${String(triggerIndex)}]`),
      ),
    };
  }
  function parseClueTrigger(value, path) {
    const trigger = expectRecord(value, path);
    const kind = expectString(trigger["kind"], `${path}.kind`);
    const id = expectString(trigger["id"], `${path}.id`);
    if (kind === "room") {
      return { kind: "room", roomId: expectRoomId(id, `${path}.id`) };
    }
    if (kind === "item") {
      const itemId = expectItemId(id, `${path}.id`);
      const item = itemDefinitions.find((candidate) => candidate.id === itemId);
      if (item === void 0) {
        throw new Error(`${path}.id references a missing item.`);
      }
      return { kind: "message", text: item.examination };
    }
    if (kind === "message") {
      const message = messages_default[id];
      const text = expectString(message, `${path}.id`);
      return { kind: "message", text };
    }
    if (kind === "rule") {
      if (!clueRuleIds.has(id)) {
        throw new Error(`${path}.id references an unknown clue rule.`);
      }
      return { kind: "rule", ruleId: id };
    }
    throw new Error(`${path}.kind must be "room", "item", "message", or "rule".`);
  }
  function parseInitialState(value) {
    const state2 = expectRecord(value, "initial-state");
    return {
      currentRoom: expectRoomId(state2["currentRoom"], "initial-state.currentRoom"),
      inventory: expectArray(state2["inventory"], "initial-state.inventory").map((itemId, index) =>
        expectItemId(itemId, `initial-state.inventory[${String(index)}]`),
      ),
      roomObjects: parseInitialRoomItems(state2["roomObjects"], "initial-state.roomObjects"),
      diggables: parseDiggables(state2["diggables"], "initial-state.diggables"),
      turn: expectNumber(state2["turn"], "initial-state.turn"),
      score: expectNumber(state2["score"], "initial-state.score"),
      capacity: expectNumber(state2["capacity"], "initial-state.capacity"),
      buildingGateOpen: expectBoolean(state2["buildingGateOpen"], "initial-state.buildingGateOpen"),
      mazeWeightOnButton: expectBoolean(state2["mazeWeightOnButton"], "initial-state.mazeWeightOnButton"),
      computerRepaired: expectBoolean(state2["computerRepaired"], "initial-state.computerRepaired"),
      saunaLevel: expectNumber(state2["saunaLevel"], "initial-state.saunaLevel"),
      keyLevel: expectNumber(state2["keyLevel"], "initial-state.keyLevel"),
      needsUrination: expectBoolean(state2["needsUrination"], "initial-state.needsUrination"),
      combination: expectNumber(state2["combination"], "initial-state.combination"),
      pendingPrompt: null,
      ethernetConnected: expectBoolean(state2["ethernetConnected"], "initial-state.ethernetConnected"),
      mode: "dungeon",
      loggedIn: false,
      unixDirectory: { kind: "home" },
      uncompressed: false,
      sentUnixCommands: [],
      ftpTransferType: "ascii",
      ftpIdentity: null,
      floppyInserted: false,
      combinationKnown: false,
      inBus: false,
      mailRestricted: false,
      holeOpen: false,
      blackLight: false,
      jarContents: [],
      endgame: false,
      questionOrder: questionDefinitions
        .filter((question) => question.id !== "fallback-question")
        .map((question) => question.id),
      currentQuestionId: null,
    };
  }
  function parseInitialRoomItems(value, path) {
    const roomsWithItems = expectRecord(value, path);
    const parsed = {};
    for (const roomId of roomIds) {
      const typedRoomId = roomId;
      parsed[typedRoomId] = parseItemArray(roomsWithItems[roomId], `${path}.${roomId}`);
    }
    return parsed;
  }
  function parseDiggables(value, path) {
    const diggables = expectRecord(value, path);
    const parsed = {};
    for (const roomId of roomIds) {
      const roomValue = diggables[roomId];
      parsed[roomId] = roomValue === null ? null : parseItemArray(roomValue, `${path}.${roomId}`);
    }
    return parsed;
  }
  function parseItemArray(value, path) {
    return expectArray(value, path).map((itemId, index) => expectItemId(itemId, `${path}[${String(index)}]`));
  }
  function expectRecord(value, path) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw new Error(`${path} must be an object.`);
    }
    return value;
  }
  function expectArray(value, path) {
    if (!Array.isArray(value)) {
      throw new Error(`${path} must be an array.`);
    }
    return value;
  }
  function expectString(value, path) {
    if (typeof value !== "string" || value.length === 0) {
      throw new Error(`${path} must be a non-empty string.`);
    }
    return value;
  }
  function expectNumber(value, path) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error(`${path} must be a finite number.`);
    }
    return value;
  }
  function expectBoolean(value, path) {
    if (typeof value !== "boolean") {
      throw new Error(`${path} must be a boolean.`);
    }
    return value;
  }
  function expectRoomId(value, path) {
    const roomId = expectString(value, path);
    if (!isRoomId(roomId)) {
      throw new Error(`${path} references unknown room "${roomId}".`);
    }
    return roomId;
  }
  function expectItemId(value, path) {
    const itemId = expectString(value, path);
    if (!isItemId(itemId)) {
      throw new Error(`${path} references unknown item "${itemId}".`);
    }
    return itemId;
  }
  function isRoomId(value) {
    return roomIds.has(value);
  }
  function isItemId(value) {
    return itemIds.has(value);
  }
  function isDirection(value) {
    return directions.has(value);
  }

  // src/types.ts
  var recentMessageLimit = 6;

  // src/game.ts
  var directions2 = [
    "north",
    "south",
    "east",
    "west",
    "northeast",
    "southeast",
    "northwest",
    "southwest",
    "up",
    "down",
    "in",
    "out",
  ];
  var unixCommandIds = unixCommandDefinitions.map((command) => command.id);
  var transferableUnixCommandIds = unixCommandIds.filter((command) => command !== "exit" && command !== "help");
  var eggTownRooms = [
    "main-oaktree",
    "main-vermont",
    "main-sycamore",
    "first-maple",
    "first-oaktree",
    "first-vermont",
    "first-sycamore",
    "second-maple",
    "second-oaktree",
    "second-vermont",
    "second-sycamore",
    "third-maple",
    "third-oaktree",
    "third-vermont",
    "third-sycamore",
    "fourth-maple",
    "fourth-oaktree",
    "fourth-vermont",
  ];
  var jarItemIds = ["paper", "diamond", "emerald", "license", "coins", "egg", "nitric", "glycerine"];
  var directionAliases = {
    n: "north",
    north: "north",
    s: "south",
    south: "south",
    e: "east",
    east: "east",
    w: "west",
    west: "west",
    ne: "northeast",
    northeast: "northeast",
    se: "southeast",
    southeast: "southeast",
    nw: "northwest",
    northwest: "northwest",
    sw: "southwest",
    southwest: "southwest",
    u: "up",
    up: "up",
    d: "down",
    down: "down",
    in: "in",
    enter: "in",
    board: "in",
    on: "in",
    out: "out",
    exit: "out",
    leave: "out",
    off: "out",
  };
  var fogPreviewArtRows = [
    "       +----------------------------------------+",
    "       |  ~   ~   ~   ~   ~   ~   ~   ~   ~   ~ |",
    "       |        ?   Fog hides this location   ? |",
    "       |  ~   ~   ~   ~   ~   ~   ~   ~   ~   ~ |",
    "       +----------------------------------------+",
  ];
  var directionLabels = {
    north: "North",
    south: "South",
    east: "East",
    west: "West",
    northeast: "Northeast",
    southeast: "Southeast",
    northwest: "Northwest",
    southwest: "Southwest",
    up: "Up",
    down: "Down",
    in: "In",
    out: "Out",
  };
  function createGameState(random = () => 0.501) {
    const randomValue = random();
    const eggRandomValue = random();
    if (!Number.isFinite(randomValue) || randomValue < 0 || randomValue >= 1) {
      throw new Error("The random source must return a finite number from 0 (inclusive) to 1 (exclusive).");
    }
    if (!Number.isFinite(eggRandomValue) || eggRandomValue < 0 || eggRandomValue >= 1) {
      throw new Error("The random source must return a finite number from 0 (inclusive) to 1 (exclusive).");
    }
    const eggRoom = eggTownRooms[Math.floor(eggRandomValue * eggTownRooms.length)];
    if (eggRoom === void 0) {
      throw new Error("Could not choose an egg room.");
    }
    let roomObjects = cloneRoomObjects(initialGameState.roomObjects);
    for (const room of roomDefinitions) {
      if (roomObjects[room.id].includes("egg")) {
        roomObjects = withRoomObjects(roomObjects, room.id, removeOne(roomObjects[room.id], "egg"));
      }
    }
    roomObjects = withRoomObjects(roomObjects, eggRoom, [...roomObjects[eggRoom], "egg"]);
    const questionOrder = questionDefinitions
      .filter((question) => question.id !== "fallback-question")
      .map((question) => question.id);
    for (let index = questionOrder.length - 1; index > 0; index -= 1) {
      const shuffleValue = random();
      if (!Number.isFinite(shuffleValue) || shuffleValue < 0 || shuffleValue >= 1) {
        throw new Error("The random source must return a finite number from 0 (inclusive) to 1 (exclusive).");
      }
      const swapIndex = Math.floor(shuffleValue * (index + 1));
      const current = questionOrder[index];
      const swapped = questionOrder[swapIndex];
      if (current !== void 0 && swapped !== void 0) {
        questionOrder[index] = swapped;
        questionOrder[swapIndex] = current;
      }
    }
    return {
      currentRoom: initialGameState.currentRoom,
      previousRoom: null,
      lastMovement: null,
      visitedRooms: [initialGameState.currentRoom],
      inventory: [...initialGameState.inventory],
      roomObjects,
      diggables: cloneDiggables(initialGameState.diggables),
      roomSnapshots: createEmptyRoomSnapshots(),
      turn: initialGameState.turn,
      score: initialGameState.score,
      capacity: initialGameState.capacity,
      buildingGateOpen: initialGameState.buildingGateOpen,
      mazeWeightOnButton: initialGameState.mazeWeightOnButton,
      computerRepaired: initialGameState.computerRepaired,
      saunaLevel: initialGameState.saunaLevel,
      keyLevel: initialGameState.keyLevel,
      needsUrination: initialGameState.needsUrination,
      combination: 100 + Math.floor(randomValue * 900),
      pendingPrompt: null,
      ethernetConnected: initialGameState.ethernetConnected,
      mode: initialGameState.mode,
      loggedIn: initialGameState.loggedIn,
      unixDirectory: initialGameState.unixDirectory,
      uncompressed: initialGameState.uncompressed,
      sentUnixCommands: [...initialGameState.sentUnixCommands],
      ftpTransferType: initialGameState.ftpTransferType,
      ftpIdentity: initialGameState.ftpIdentity,
      floppyInserted: initialGameState.floppyInserted,
      combinationKnown: initialGameState.combinationKnown,
      inBus: initialGameState.inBus,
      mailRestricted: initialGameState.mailRestricted,
      holeOpen: initialGameState.holeOpen,
      blackLight: initialGameState.blackLight,
      jarContents: [...initialGameState.jarContents],
      endgame: initialGameState.endgame,
      questionOrder,
      currentQuestionId: initialGameState.currentQuestionId,
      messageHistory: [],
      discoveredClues: [],
      lifecycle: "playing",
    };
  }
  function dispatchCommand(state2, input, random = () => 0.501) {
    return recordCommandOutput(state2, dispatchCommandTransition(state2, input, random));
  }
  function dispatchCommandTransition(state2, input, random) {
    const command = normalizeCommand(input);
    if (command.length === 0) {
      return result(state2);
    }
    if (command === "restart" && state2.lifecycle !== "playing") {
      return result(createGameState(random), [gameMessages.restart]);
    }
    if (state2.lifecycle === "dead") {
      return result(state2, [gameMessages.dead]);
    }
    if (state2.lifecycle === "won") {
      return result(state2, [gameMessages.won]);
    }
    const nextState = {
      ...state2,
      turn: state2.turn + 1,
    };
    if (state2.pendingPrompt !== null) {
      return handlePrompt(nextState, command);
    }
    if (state2.mode === "unix") {
      return handleUnixCommand(nextState, command);
    }
    if (state2.mode === "ftp") {
      return handleFtpCommand(nextState, command);
    }
    if (state2.mode === "dos") {
      return handleDosCommand(nextState, command);
    }
    if (command === "clear") {
      return {
        state: nextState,
        messages: [],
        effects: [{ type: "clear-messages" }],
      };
    }
    if (command === "help" || command === "?") {
      return result(nextState, gameMessages.help);
    }
    if (command === "look" || command === "l") {
      return result(nextState, [describeRoom(nextState)]);
    }
    if (command === "inventory" || command === "i") {
      return result(nextState, [describeInventory(nextState)]);
    }
    if (command === "score") {
      return state2.endgame
        ? result(nextState, [`Your endgame score is ${String(endgameScore(nextState))} out of a possible 110 points.`])
        : result(nextState, [`Your score is ${String(regularScore(nextState))} out of a possible 90 points.`]);
    }
    if (command === "dig") {
      return dig(nextState);
    }
    if (command === "save") {
      return result(nextState, [gameMessages.saveUnavailable]);
    }
    if (command === "restore") {
      return result(nextState, [gameMessages.restoreUnavailable]);
    }
    if (command in directionAliases) {
      return move(nextState, resolveDirection(command));
    }
    const [verb = "", ...argumentWords] = command.split(" ");
    const target = resolveTarget(argumentWords);
    if (verb === "go" || verb === "walk" || verb === "move") {
      const resolvedDirection = directionAliases[target];
      return resolvedDirection === void 0
        ? result(nextState, [gameMessages.unknownDirection])
        : move(nextState, resolvedDirection);
    }
    if (verb === "examine" || verb === "describe" || verb === "read" || verb === "x") {
      return examine(nextState, target);
    }
    if (verb === "look" && argumentWords[0] === "at") {
      return examine(nextState, resolveTarget(argumentWords.slice(1)));
    }
    if (verb === "take" || verb === "get") {
      return target === "all" ? takeAll(nextState) : take(nextState, target);
    }
    if (verb === "drop" || verb === "throw") {
      return drop(nextState, target);
    }
    if (verb === "shake" || verb === "wave") {
      return shake(nextState, target);
    }
    if (verb === "feed") {
      return feed(nextState, target);
    }
    if (verb === "press" || verb === "push" || verb === "switch" || verb === "flick") {
      return press(nextState, target);
    }
    if (verb === "climb") {
      return climb(nextState, target);
    }
    if (verb === "drive") {
      return result(nextState, [state2.inBus ? gameMessages.drivingInstruction : gameMessages.notOnVehicle]);
    }
    if (verb === "swim") {
      return swim(nextState);
    }
    if (verb === "sleep" || verb === "lie") {
      return sleep(nextState);
    }
    if (verb === "urinate" || verb === "piss") {
      return urinate(nextState);
    }
    if (verb === "flush") {
      return flush(nextState);
    }
    if (verb === "eat") {
      return eat(nextState, target);
    }
    if (verb === "turn") {
      return turn(nextState, target, argumentWords.at(-1) ?? "");
    }
    if (verb === "break" || verb === "chop" || verb === "cut") {
      return breakObject(nextState, target);
    }
    if (verb === "put" || verb === "insert") {
      return put(nextState, argumentWords);
    }
    if (verb === "type") {
      return typeAtComputer(nextState);
    }
    if (verb === "reset") {
      return resetPc(nextState);
    }
    return result(nextState, [gameMessages.unknownCommand]);
  }
  function handlePrompt(state2, command) {
    const prompt = state2.pendingPrompt;
    if (prompt === null) {
      throw new Error("Prompt handling requires a pending prompt.");
    }
    if (prompt.kind === "unix-login") {
      if (command === "cancel login") {
        return result(
          {
            ...state2,
            pendingPrompt: null,
            mode: "dungeon",
          },
          [gameMessages.loginCancelled],
        );
      }
      if (prompt.field === "username") {
        const username = command.startsWith("login username ") ? command.slice("login username ".length) : "";
        if (username.length === 0) {
          return result(state2, [gameMessages.promptActionRequired]);
        }
        return result(
          {
            ...state2,
            pendingPrompt: { kind: "unix-login", field: "password", username },
          },
          [],
        );
      }
      const password = command.startsWith("login password ") ? command.slice("login password ".length) : "";
      if (password.length === 0) {
        return result(state2, [gameMessages.promptActionRequired]);
      }
      if (prompt.username === "toukmond" && password === "robert") {
        return result(
          {
            ...state2,
            pendingPrompt: null,
            loggedIn: true,
            mode: "unix",
            unixDirectory: { kind: "home" },
          },
          [gameMessages.unixWelcome],
        );
      }
      return result(
        {
          ...state2,
          pendingPrompt: { kind: "unix-login", field: "username", username: null },
        },
        [gameMessages.loginIncorrect],
      );
    }
    if (prompt.kind === "ftp-login") {
      if (command === "cancel login") {
        return result(
          {
            ...state2,
            pendingPrompt: null,
            mode: "unix",
          },
          [gameMessages.loginCancelled],
        );
      }
      if (prompt.field === "username") {
        const username = command.startsWith("ftp username ") ? command.slice("ftp username ".length) : "";
        if (username.length === 0) {
          return result(state2, [gameMessages.promptActionRequired]);
        }
        if (username === "toukmond") {
          return result(state2, [gameMessages.ftpToukmondDenied]);
        }
        return result(
          {
            ...state2,
            pendingPrompt: { kind: "ftp-login", field: "password", username },
          },
          [],
        );
      }
      const identity = command.startsWith("ftp password ") ? command.slice("ftp password ".length) : "";
      if (identity.length === 0) {
        return result(state2, [gameMessages.promptActionRequired]);
      }
      if (prompt.username !== "anonymous") {
        return result(
          {
            ...state2,
            pendingPrompt: { kind: "ftp-login", field: "username", username: null },
          },
          [gameMessages.ftpLoginFailed],
        );
      }
      return result(
        {
          ...state2,
          pendingPrompt: null,
          mode: "ftp",
          ftpIdentity: identity,
        },
        [gameMessages.ftpConnected],
      );
    }
    if (prompt.kind === "rlogin") {
      const password = command.startsWith("rlogin password ") ? command.slice("rlogin password ".length) : "";
      if (password.length === 0) {
        return command === "cancel login"
          ? result({ ...state2, pendingPrompt: null }, [gameMessages.loginCancelled])
          : result(state2, [gameMessages.promptActionRequired]);
      }
      if (password !== "worms") {
        return result({ ...state2, pendingPrompt: null }, [gameMessages.loginIncorrect]);
      }
      return completeGammaRlogin(state2);
    }
    if (prompt.kind === "question") {
      const match = /^answer (\d+)$/.exec(command);
      const question = getQuestion(prompt.questionId);
      const answerIndex = match === null ? -1 : Number(match[1]);
      const chosen = question.choices[answerIndex];
      if (chosen === void 0) {
        return result(state2, [gameMessages.promptActionRequired]);
      }
      const accepted =
        prompt.questionId === "ftp-password" && state2.ftpIdentity !== null ? [state2.ftpIdentity] : question.answers;
      if (!accepted.includes(chosen.toLowerCase())) {
        return result(state2, [gameMessages.incorrectAnswer]);
      }
      const direction = state2.lastMovement === "south" ? "south" : "north";
      const destination = questionDestination(state2.currentRoom, direction);
      const answered = enterRoom(
        {
          ...state2,
          pendingPrompt: null,
          currentQuestionId: null,
        },
        destination,
        direction,
      );
      return {
        ...answered,
        messages: [gameMessages.correctAnswer, ...answered.messages],
      };
    }
    if (command.startsWith("digit ")) {
      const digit = command.slice("digit ".length);
      if (!/^\d$/.test(digit) || prompt.entered.length >= 3) {
        return result(state2, [gameMessages.invalidCombinationDigit]);
      }
      return result(
        {
          ...state2,
          pendingPrompt: {
            ...prompt,
            entered: `${prompt.entered}${digit}`,
          },
        },
        [],
      );
    }
    if (command === "clear combination") {
      return result(
        {
          ...state2,
          pendingPrompt: { ...prompt, entered: "" },
        },
        [],
      );
    }
    if (command === "cancel combination") {
      return result({ ...state2, pendingPrompt: null }, [gameMessages.combinationCancelled]);
    }
    if (command !== "submit combination") {
      return result(state2, [gameMessages.promptActionRequired]);
    }
    if (prompt.entered.length !== 3) {
      return result(state2, [gameMessages.combinationIncomplete]);
    }
    const withoutPrompt = { ...state2, pendingPrompt: null };
    if (Number(prompt.entered) !== state2.combination) {
      return result(withoutPrompt, [gameMessages.incorrectCombination]);
    }
    const entered = enterRoom(withoutPrompt, "gamma-computing-center", "west");
    return {
      ...entered,
      messages: [gameMessages.combinationOpened, ...entered.messages],
    };
  }
  function describeRoom(state2) {
    if (!isRoomIlluminated(state2)) {
      return gameMessages.pitchDark;
    }
    const roomDescription2 = getRoom(state2.currentRoom).description;
    if (state2.currentRoom === "computer-room") {
      return `${roomDescription2} ${state2.computerRepaired ? gameMessages.computerRunning : gameMessages.computerStopped}`;
    }
    if (state2.currentRoom === "sauna") {
      return `${roomDescription2} ${saunaDescription(state2.saunaLevel)}`;
    }
    if (state2.currentRoom === "red-room") {
      return state2.roomObjects["red-room"].includes("towel")
        ? roomDescription2
        : `${roomDescription2} ${gameMessages.holeRevealedDescription}`;
    }
    if (state2.currentRoom === "bathroom" && state2.roomObjects["urinal-room"].length > 0) {
      return `${roomDescription2} ${gameMessages.urinalContentsPrefix}${state2.roomObjects["urinal-room"].map((itemId) => getItem(itemId).name).join(", ")}.`;
    }
    if (state2.currentRoom === "marine-life-area" && state2.blackLight) {
      return `${roomDescription2} ${gameMessages.blackLightDescription}`;
    }
    return state2.inBus ? `${roomDescription2} ${gameMessages.onBusDescription}` : roomDescription2;
  }
  function createGameView(stateOrResult, messages2 = []) {
    const isResult = "state" in stateOrResult;
    const state2 = isResult ? stateOrResult.state : stateOrResult;
    const latestMessages = isResult ? stateOrResult.messages : messages2;
    const viewMessages = isResult
      ? state2.messageHistory
      : [...state2.messageHistory, ...latestMessages].slice(-recentMessageLimit);
    const room = getRoom(state2.currentRoom);
    const totalCarriedWeight = carriedWeight(state2);
    const actions2 = createActions(state2);
    const displayedMovementActions = displayMovementActions(state2, actions2);
    const locationSegments = createLocationSegments(state2, actions2);
    const locationRows2 = locationSegments.map((row) => row.map((segment) => segment.text).join(""));
    const minimap = createMinimap(state2, locationRows2);
    const atmosphere = regionAtmosphereByRegion.get(room.region);
    if (atmosphere === void 0) {
      throw new Error(`Region "${room.region}" is missing an atmosphere.`);
    }
    const blockedExits2 = displayedMovementActions.flatMap((action) =>
      action.category === "movement" && action.disabledReason !== null
        ? [{ label: action.label, reason: action.disabledReason }]
        : [],
    );
    const score = state2.endgame ? endgameScore(state2) : regularScore(state2);
    const maximumScore = state2.endgame ? 110 : 90;
    const scoredTreasures = scoredTreasureItems(state2);
    return {
      currentRoom: {
        id: room.id,
        name: room.name,
        description: describeRoom(state2),
      },
      activeRegion: room.region,
      atmosphere,
      locationHint: locationHintFor(state2),
      blockedExits: blockedExits2,
      locationRows: locationRows2,
      locationSegments,
      mapRows: minimap.rows,
      mapMarkers: minimap.markers,
      inventory: state2.inventory.map((itemId) => {
        const item = getItem(itemId);
        return {
          id: item.id,
          glyph: item.glyph,
          name: item.name,
          weight: item.weight,
          category: item.category,
          categoryLabel: getItemCategory(item.category).label,
          contents:
            item.id === "jar"
              ? state2.jarContents.map((itemId2) => {
                  const contained = getItem(itemId2);
                  return {
                    id: contained.id,
                    glyph: contained.glyph,
                    name: contained.name,
                    weight: contained.weight,
                  };
                })
              : [],
          actions: actions2.filter(
            (action) =>
              action.category === "object" && action.targetScope === "inventory" && action.targetId === item.id,
          ),
        };
      }),
      actions: actions2,
      journal: state2.discoveredClues.map((clueId) => {
        const clue = clueDefinitions.find((candidate) => candidate.id === clueId);
        if (clue === void 0) {
          throw new Error(`Unknown discovered clue "${clueId}".`);
        }
        return {
          id: clue.id,
          title: clue.title,
          text: formatClueText(clue.text, state2),
        };
      }),
      status: {
        mode:
          state2.mode === "unix" ? "Unix" : state2.mode === "ftp" ? "FTP" : state2.mode === "dos" ? "DOS" : "Dungeon",
        score,
        maximumScore,
        turn: state2.turn,
        carriedWeight: totalCarriedWeight,
        capacity: state2.capacity,
        dead: state2.lifecycle === "dead",
        won: state2.lifecycle === "won",
        treasuresScored: scoredTreasures.length,
        maximumTreasures: state2.endgame ? 11 : 9,
      },
      highlights: isResult ? (stateOrResult.highlights ?? []) : state2.lifecycle === "won" ? ["victory"] : [],
      victory:
        state2.lifecycle === "won"
          ? {
              score,
              maximumScore: 110,
              treasures: scoredTreasures.map((item) => item.name),
              wizardPassword: gameMessages.wizardPassword,
            }
          : null,
      messages: [...viewMessages],
      latestMessages: [...latestMessages],
      prompt:
        state2.pendingPrompt === null
          ? null
          : {
              kind: state2.pendingPrompt.kind,
              title:
                state2.pendingPrompt.kind === "combination"
                  ? "Locked computing-center door"
                  : state2.pendingPrompt.kind === "unix-login"
                    ? "Pokey UNIX login"
                    : state2.pendingPrompt.kind === "ftp-login"
                      ? "Gamma FTP login"
                      : state2.pendingPrompt.kind === "question"
                        ? "Endgame question"
                        : "Gamma remote login",
              description:
                state2.pendingPrompt.kind === "combination"
                  ? "Enter the three-digit combination using the buttons below."
                  : state2.pendingPrompt.kind === "question"
                    ? getQuestion(state2.pendingPrompt.questionId).question
                    : state2.pendingPrompt.kind === "rlogin"
                      ? "Choose the remote password."
                      : state2.pendingPrompt.field === "username"
                        ? "Choose a user name."
                        : "Choose a password or identity.",
              entered: state2.pendingPrompt.kind === "combination" ? state2.pendingPrompt.entered : "",
              progress: promptProgress(state2),
            },
    };
  }
  function move(state2, direction) {
    if (!isRoomIlluminated(state2)) {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        [gameMessages.deathByGrue],
      );
    }
    const room = getRoom(state2.currentRoom);
    const nextRoom = room.exits[direction];
    if (nextRoom !== void 0) {
      if (nextRoom === state2.currentRoom) {
        return result(state2, [gameMessages.mazeLoop]);
      }
      if (state2.inBus && !isTownRoom(nextRoom)) {
        return result(state2, [gameMessages.busCannotGo]);
      }
      if (nextRoom === "fourth-vermont" && state2.holeOpen) {
        if (state2.inBus) {
          return result(
            {
              ...state2,
              lifecycle: "dead",
            },
            [gameMessages.deathByBusHole],
          );
        }
        const fall = enterRoom(state2, "vermont-station", direction);
        return {
          ...fall,
          messages: [gameMessages.fellThroughHole, ...fall.messages],
        };
      }
      if (state2.inBus) {
        state2 = moveBus(state2, nextRoom);
      }
      return enterRoom(state2, nextRoom, direction);
    }
    if (!room.conditionalExits.includes(direction)) {
      return result(state2, [gameMessages.cannotGo]);
    }
    if (room.id === "building-front") {
      if (!state2.inventory.includes("key")) {
        return result(state2, [gameMessages.gateLocked]);
      }
      if (state2.buildingGateOpen) {
        return enterRoom(state2, "old-building-hallway", direction);
      }
      return result(
        {
          ...state2,
          buildingGateOpen: true,
        },
        [gameMessages.gateOpened],
      );
    }
    if (room.id === "bear-hangout") {
      return roomHasObject(state2, "bear")
        ? result(
            {
              ...state2,
              lifecycle: "dead",
            },
            [gameMessages.deathByBear],
          )
        : result(state2, [gameMessages.cannotGo]);
    }
    if (room.id === "old-building-hallway" && direction === "north") {
      if (state2.keyLevel > 0 && state2.inventory.includes("key")) {
        return enterRoom(state2, "meadow", direction);
      }
      return result(state2, [gameMessages.meadowDoorLocked]);
    }
    if (room.id === "weight-room" && direction === "down") {
      return enterRoom(state2, "maze-button-room", direction);
    }
    if (room.id === "maze-button-room") {
      if (direction === "northwest") {
        return state2.mazeWeightOnButton
          ? enterRoom(state2, "maze-northwest", direction)
          : result(state2, [gameMessages.cannotGo]);
      }
      if (direction === "up") {
        return state2.mazeWeightOnButton
          ? result(state2, [gameMessages.cannotGo])
          : enterRoom(state2, "weight-room", direction);
      }
    }
    if (room.id === "reception-area" && direction === "south") {
      if (state2.saunaLevel === 3) {
        return result(
          {
            ...state2,
            lifecycle: "dead",
          },
          [gameMessages.healthClubExplosion],
        );
      }
      return enterRoom(state2, "health-club-front", direction);
    }
    if (
      (room.id === "lakefront-north" && (direction === "south" || direction === "in")) ||
      (room.id === "lakefront-south" && (direction === "north" || direction === "in"))
    ) {
      return swim(state2);
    }
    if (room.id === "cave-entrance" && (direction === "south" || direction === "in")) {
      return {
        ...enterRoom(state2, "misty-room", direction),
        messages: [
          gameMessages.caveCollapse,
          getRoom("misty-room").name,
          describeRoom({ ...state2, currentRoom: "misty-room" }),
        ],
      };
    }
    if (room.id === "north-end-cave-passage" && direction === "west") {
      return result(
        {
          ...state2,
          pendingPrompt: { kind: "combination", entered: "" },
        },
        [gameMessages.combinationPrompt],
      );
    }
    if (room.id === "red-room" && direction === "down") {
      if (roomHasObject(state2, "towel")) {
        return result(state2, [gameMessages.towelBlocksHole]);
      }
      return enterRoom(state2, "long-hallway-middle", direction);
    }
    if (room.id === "treasure-room" && direction === "north") {
      return state2.endgame
        ? enterRoom(state2, "endgame-hallway-one", direction)
        : result(state2, [gameMessages.endgameLocked]);
    }
    if (room.id === "main-maple" && direction === "northwest") {
      if (!state2.inBus) {
        return result(state2, [gameMessages.gateWontOpen]);
      }
      return enterRoom(moveBus(state2, "museum-entrance"), "museum-entrance", direction);
    }
    if (room.id === "fifth-oaktree" && direction === "east") {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        state2.inBus ? [gameMessages.deathByBusCliff] : [gameMessages.deathByCliff],
      );
    }
    if (isTownRoom(room.id) && direction === "in") {
      if (!roomHasObject(state2, "bus")) {
        return result(state2, [gameMessages.noBusHere]);
      }
      if (state2.inBus) {
        return result(state2, [gameMessages.alreadyInBus]);
      }
      if (!state2.inventory.includes("license")) {
        return result(state2, [gameMessages.noBusLicense]);
      }
      return result(
        {
          ...state2,
          inBus: true,
          mailRestricted: true,
        },
        [gameMessages.boardedBus],
      );
    }
    if (isTownRoom(room.id) && direction === "out") {
      if (!state2.inBus) {
        return result(state2, [gameMessages.alreadyOffBus]);
      }
      return result({ ...state2, inBus: false }, [gameMessages.leftBus]);
    }
    if (room.id === "classroom" && direction === "east") {
      return result(state2, [gameMessages.classroomLocked]);
    }
    if (room.id === "vermont-station" && direction === "in") {
      return enterRoom(state2, "museum-station", direction);
    }
    return result(state2, [gameMessages.cannotGo]);
  }
  function enterRoom(state2, roomId, direction) {
    const firstVisit = !state2.visitedRooms.includes(roomId);
    const visitedRooms = firstVisit ? [...state2.visitedRooms, roomId] : state2.visitedRooms;
    const won = roomId === "winners-room" && endgameScore(state2) === 110;
    let nextState = {
      ...state2,
      currentRoom: roomId,
      previousRoom: state2.currentRoom,
      lastMovement: direction,
      visitedRooms,
      roomSnapshots: {
        ...state2.roomSnapshots,
        [state2.currentRoom]: createLocationLines(state2),
      },
      lifecycle: won ? "won" : state2.lifecycle,
    };
    if (isQuestionRoom(roomId)) {
      const questionId = state2.questionOrder[0] ?? "fallback-question";
      const questionOrder = state2.questionOrder.length === 0 ? state2.questionOrder : state2.questionOrder.slice(1);
      nextState = {
        ...nextState,
        questionOrder,
        currentQuestionId: questionId,
        pendingPrompt: { kind: "question", questionId },
      };
      const messages3 = [
        getRoom(roomId).name,
        ...(firstVisit ? [gameMessages.firstVisit] : []),
        getQuestion(questionId).question,
      ];
      return result(nextState, messages3);
    }
    let messages2 = [getRoom(roomId).name, describeRoom(nextState)];
    if (firstVisit) {
      messages2.push(gameMessages.firstVisit);
    }
    if (roomId === "sauna" && nextState.saunaLevel === 3) {
      const melted = meltSaunaItems(nextState);
      nextState = melted.state;
      messages2 = [...messages2, ...melted.messages];
    }
    if (won) {
      messages2.push(gameMessages.won);
    }
    return result(nextState, messages2);
  }
  function createLocationLines(state2) {
    return createLocationSegments(state2, createActions(state2)).map((row) =>
      row.map((segment) => segment.text).join(""),
    );
  }
  function take(state2, target) {
    if (state2.inBus) {
      return result(state2, [gameMessages.cannotTakeOnBus]);
    }
    if (target.length === 0) {
      return result(state2, [gameMessages.mustSupplyObject]);
    }
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (state2.inventory.includes("jar") && state2.jarContents.includes(item.id)) {
      return result(
        {
          ...state2,
          inventory: [...state2.inventory, item.id],
          jarContents: removeOne(state2.jarContents, item.id),
        },
        [gameMessages.jarRemoved],
      );
    }
    const room = getRoom(state2.currentRoom);
    const itemIsHere = state2.roomObjects[state2.currentRoom].includes(item.id) || room.scenery.includes(item.id);
    if (!itemIsHere) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (!item.portable) {
      return result(state2, [gameMessages.cannotTake]);
    }
    if (carriedWeight(state2) + item.weight > state2.capacity) {
      return result(state2, [gameMessages.loadTooHeavy]);
    }
    const takeMessage = gameMessages.taken.replace("{item}", item.name.toLowerCase());
    const messages2 =
      item.id === "towel" && state2.currentRoom === "red-room"
        ? [takeMessage, gameMessages.towelRevealsHole]
        : [takeMessage];
    const nextState = {
      ...state2,
      inventory: [...state2.inventory, item.id],
      mazeWeightOnButton: item.id === "weight" ? false : state2.mazeWeightOnButton,
      roomObjects: withRoomObjects(
        state2.roomObjects,
        state2.currentRoom,
        removeOne(state2.roomObjects[state2.currentRoom], item.id),
      ),
    };
    return result(
      {
        ...nextState,
        score: regularScore(nextState),
      },
      messages2,
    );
  }
  function takeAll(state2) {
    if (state2.inBus) {
      return result(state2, [gameMessages.cannotTakeOnBus]);
    }
    let current = state2;
    const messages2 = [];
    for (const itemId of state2.roomObjects[state2.currentRoom]) {
      const item = getItem(itemId);
      if (!item.portable) {
        continue;
      }
      const taken = take(current, primaryAlias(itemId));
      current = taken.state;
      messages2.push(...taken.messages);
    }
    return result(current, messages2.length > 0 ? messages2 : [gameMessages.nothingToTake]);
  }
  function drop(state2, target) {
    if (state2.inBus) {
      return result(state2, [gameMessages.cannotDropOnBus]);
    }
    if (target.length === 0) {
      return result(state2, [gameMessages.mustSupplyObject]);
    }
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!state2.inventory.includes(item.id)) {
      return result(state2, [gameMessages.notCarrying]);
    }
    return dropCarriedItem(state2, item.id);
  }
  function dropCarriedItem(state2, itemId, weightOnMazeButton = false) {
    const withoutItem = removeOne(state2.inventory, itemId);
    const roomObjects = [...state2.roomObjects[state2.currentRoom], itemId];
    if (itemId === "jar" && state2.jarContents.includes("nitric") && state2.jarContents.includes("glycerine")) {
      const exploded = {
        ...state2,
        inventory: withoutItem,
        jarContents: [],
        roomObjects: withRoomObjects(state2.roomObjects, state2.currentRoom, removeOne(roomObjects, "jar")),
        holeOpen: state2.holeOpen || state2.currentRoom === "fourth-vermont",
      };
      if (state2.currentRoom === "fourth-vermont") {
        const fall = enterRoom(exploded, "vermont-station", "down");
        return {
          ...fall,
          messages: [gameMessages.jarExploded, gameMessages.fellThroughHole, ...fall.messages],
        };
      }
      return result(exploded, [gameMessages.jarExploded]);
    }
    if (itemId === "food" && state2.currentRoom === "bear-hangout" && roomObjects.includes("bear")) {
      return result(
        {
          ...state2,
          inventory: withoutItem,
          roomObjects: withRoomObjects(
            state2.roomObjects,
            "bear-hangout",
            roomObjects.filter((roomItemId) => roomItemId !== "bear" && roomItemId !== "food").concat("key"),
          ),
        },
        [gameMessages.bearTakesFood],
      );
    }
    let droppedRoomObjects = withRoomObjects(state2.roomObjects, state2.currentRoom, roomObjects);
    let jarContents = state2.jarContents;
    const spillsJarContents = itemId === "jar" && jarContents.length > 0;
    const messages2 = spillsJarContents
      ? []
      : [gameMessages.dropped.replace("{item}", getItem(itemId).name.toLowerCase())];
    if (itemId === "weight" && weightOnMazeButton) {
      messages2.push(gameMessages.mazePassageOpened);
    }
    if (spillsJarContents) {
      const detached = detachJarContents(state2, droppedRoomObjects, state2.currentRoom);
      droppedRoomObjects = detached.roomObjects;
      jarContents = detached.jarContents;
      messages2.push(gameMessages.jarContentsSpilled);
    }
    const droppedState = {
      ...state2,
      inventory: withoutItem,
      mazeWeightOnButton: itemId === "weight" ? weightOnMazeButton : state2.mazeWeightOnButton,
      roomObjects: droppedRoomObjects,
      jarContents,
    };
    return result(
      {
        ...droppedState,
        score: regularScore(droppedState),
      },
      messages2,
    );
  }
  function shake(state2, target) {
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (state2.inventory.includes(item.id)) {
      return result(state2, [gameMessages.shakeNoEffect]);
    }
    if (!visibleItems(state2).includes(item.id)) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (item.id === "trees") {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        [gameMessages.deathByCoconut],
      );
    }
    if (item.id === "bear") {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        [gameMessages.deathByBear],
      );
    }
    return result(state2, [gameMessages.cannotShake]);
  }
  function feed(state2, target) {
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!visibleItems(state2).includes(item.id)) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (item.id !== "bear") {
      return result(state2, [gameMessages.cannotFeed]);
    }
    if (!state2.inventory.includes("food")) {
      return result(state2, [gameMessages.nothingForBear]);
    }
    return dropCarriedItem(state2, "food");
  }
  function press(state2, target) {
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!visibleItems(state2).includes(item.id)) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (item.id === "button") {
      return result(state2, [gameMessages.mazeButtonPressed]);
    }
    if (item.id === "switch") {
      const blackLight = !state2.blackLight;
      return result(
        {
          ...state2,
          blackLight,
        },
        [blackLight ? gameMessages.blackLightOn : gameMessages.blackLightOff],
      );
    }
    return result(state2, [gameMessages.cannotPress]);
  }
  function swim(state2) {
    if (state2.currentRoom !== "lakefront-north" && state2.currentRoom !== "lakefront-south") {
      return result(state2, [gameMessages.noWater]);
    }
    if (!state2.inventory.includes("life-preserver")) {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        [gameMessages.deathByDrowning],
      );
    }
    return enterRoom(state2, state2.currentRoom === "lakefront-north" ? "lakefront-south" : "lakefront-north", "in");
  }
  function climb(state2, target) {
    const item = target.length === 0 ? itemsByAlias.get("tree") : itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!visibleItems(state2).includes(item.id)) {
      return result(state2, [item.id === "trees" ? gameMessages.nothingToClimb : gameMessages.nothingHere]);
    }
    return item.id === "trees" ? result(state2, [gameMessages.climbTree]) : result(state2, [gameMessages.cannotClimb]);
  }
  function sleep(state2) {
    if (state2.currentRoom !== "bedroom") {
      return result(state2, [gameMessages.cannotSleepHere]);
    }
    return result(
      {
        ...state2,
        needsUrination: true,
      },
      [gameMessages.caveDream],
    );
  }
  function urinate(state2) {
    if (state2.currentRoom !== "bathroom") {
      return result(state2, [gameMessages.cannotUrinateHere]);
    }
    if (!state2.needsUrination) {
      return result(state2, [gameMessages.noUrinationNeeded]);
    }
    return result(
      {
        ...state2,
        needsUrination: false,
        roomObjects: withRoomObjects(state2.roomObjects, "urinal-room", [
          ...state2.roomObjects["urinal-room"],
          "urine",
        ]),
      },
      [gameMessages.urinationComplete],
    );
  }
  function flush(state2) {
    if (state2.currentRoom !== "bathroom") {
      return result(state2, [gameMessages.nothingToFlush]);
    }
    const contents = state2.roomObjects["urinal-room"];
    const roomObjects = {
      ...withRoomObjects(state2.roomObjects, "urinal-room", []),
      "treasure-room": [...state2.roomObjects["treasure-room"], ...contents],
    };
    const nextState = {
      ...state2,
      roomObjects,
      score: regularScore({ ...state2, roomObjects }),
    };
    const messages2 = [gameMessages.flushed];
    if (contents.includes("urine")) {
      messages2.push(gameMessages.scoreResetByUrine);
    } else if (nextState.score > state2.score) {
      messages2.push(`Your score is now ${String(nextState.score)} out of 90.`);
    }
    return result(nextState, messages2);
  }
  function eat(state2, target) {
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!state2.inventory.includes(item.id)) {
      return result(state2, [gameMessages.notCarrying]);
    }
    if (item.id !== "food") {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        [gameMessages.deathByChoking],
      );
    }
    return result(
      {
        ...state2,
        inventory: removeOne(state2.inventory, "food"),
      },
      [gameMessages.foodEaten],
    );
  }
  function turn(state2, target, direction) {
    const dial = itemsByAlias.get(target.replace(/\s+(?:clockwise|counterclockwise)$/, ""));
    if (dial === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!visibleItems(state2).includes(dial.id)) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (dial.id !== "dial") {
      return result(state2, [gameMessages.cannotTurn]);
    }
    if (direction !== "clockwise" && direction !== "counterclockwise") {
      return result(state2, [gameMessages.turnDirectionRequired]);
    }
    if (direction === "counterclockwise" && state2.saunaLevel === 0) {
      return result(state2, [gameMessages.dialAtMinimum]);
    }
    const saunaLevel = state2.saunaLevel + (direction === "clockwise" ? 1 : -1);
    const nextState = {
      ...state2,
      saunaLevel,
      lifecycle: saunaLevel === 4 ? "dead" : state2.lifecycle,
    };
    return applySaunaEffects(nextState, saunaLevel);
  }
  function applySaunaEffects(state2, saunaLevel) {
    if (saunaLevel !== 3) {
      return result(state2, [saunaHeatMessage(saunaLevel)]);
    }
    const melted = meltSaunaItems(state2);
    return result(melted.state, [saunaHeatMessage(saunaLevel), ...melted.messages]);
  }
  function meltSaunaItems(state2) {
    let nextState = state2;
    const messages2 = [];
    if (state2.inventory.includes("rms")) {
      nextState = {
        ...nextState,
        inventory: [...removeOne(nextState.inventory, "rms"), "diamond"],
      };
      messages2.push(gameMessages.rmsMelted);
    } else if (state2.roomObjects[state2.currentRoom].includes("rms")) {
      nextState = {
        ...nextState,
        roomObjects: withRoomObjects(nextState.roomObjects, state2.currentRoom, [
          ...removeOne(nextState.roomObjects[state2.currentRoom], "rms"),
          "diamond",
        ]),
      };
      messages2.push(gameMessages.rmsMelted);
    }
    if (state2.inventory.includes("floppy")) {
      nextState = {
        ...nextState,
        inventory: removeOne(nextState.inventory, "floppy"),
      };
      messages2.push(gameMessages.floppyMelted);
    } else if (state2.roomObjects[state2.currentRoom].includes("floppy")) {
      nextState = {
        ...nextState,
        roomObjects: withRoomObjects(
          nextState.roomObjects,
          state2.currentRoom,
          removeOne(nextState.roomObjects[state2.currentRoom], "floppy"),
        ),
      };
      messages2.push(gameMessages.floppyMelted);
    }
    return { state: nextState, messages: messages2 };
  }
  function put(state2, argumentWords) {
    const connectorIndex = argumentWords.findIndex((word) => ["in", "into", "on", "onto"].includes(word));
    if (connectorIndex < 1 || connectorIndex === argumentWords.length - 1) {
      return result(state2, [gameMessages.putIndirectRequired]);
    }
    const object = itemsByAlias.get(resolveTarget(argumentWords.slice(0, connectorIndex)));
    if (object === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!state2.inventory.includes(object.id)) {
      return result(state2, [gameMessages.notCarrying]);
    }
    const destinationName = resolveTarget(argumentWords.slice(connectorIndex + 1));
    const destination = itemsByAlias.get(destinationName);
    if (destination === void 0) {
      return result(state2, [gameMessages.unknownIndirectObject]);
    }
    const destinationId = destination.id === "computer" && state2.currentRoom === "pc-area" ? "pc" : destination.id;
    if (!visibleItems(state2).includes(destinationId)) {
      return result(state2, [gameMessages.indirectObjectMissing]);
    }
    if (destinationId === "mail" && state2.currentRoom === "post-office") {
      if (state2.mailRestricted) {
        return result(state2, [gameMessages.mailLocked]);
      }
      return depositTreasure(state2, object.id, "mail");
    }
    if (
      object.id === "cpu" &&
      destinationId === "computer" &&
      state2.currentRoom === "computer-room" &&
      !state2.computerRepaired
    ) {
      return result(
        {
          ...state2,
          inventory: removeOne(state2.inventory, "cpu"),
          computerRepaired: true,
        },
        [gameMessages.computerRepaired],
      );
    }
    if (object.id === "weight" && destinationId === "button" && state2.currentRoom === "maze-button-room") {
      return dropCarriedItem(state2, "weight", true);
    }
    if (destinationId === "chute" && state2.currentRoom === "cave-entrance") {
      return depositTreasure(state2, object.id, "chute");
    }
    if (destinationId === "disposal" && state2.currentRoom === "north-end-tunnel") {
      return depositTreasure(state2, object.id, "disposal");
    }
    if (destinationId === "urinal" && state2.currentRoom === "bathroom") {
      let roomObjects = withRoomObjects(state2.roomObjects, "urinal-room", [
        ...state2.roomObjects["urinal-room"],
        object.id,
      ]);
      let jarContents = state2.jarContents;
      if (object.id === "jar" && jarContents.length > 0) {
        const detached = detachJarContents(state2, roomObjects, "urinal-room");
        roomObjects = detached.roomObjects;
        jarContents = detached.jarContents;
      }
      return result(
        {
          ...state2,
          inventory: removeOne(state2.inventory, object.id),
          roomObjects,
          jarContents,
        },
        [gameMessages.objectInUrinal],
      );
    }
    if (destinationId === "box" && state2.currentRoom === "stair-landing") {
      if (object.id !== "key") {
        return result(state2, [gameMessages.cannotUpgradeWithObject]);
      }
      return result(
        {
          ...state2,
          inventory: removeOne(state2.inventory, "key"),
          keyLevel: state2.keyLevel + 1,
          roomObjects: {
            ...withRoomObjects(
              state2.roomObjects,
              "stair-landing",
              removeOne(state2.roomObjects["stair-landing"], "box"),
            ),
            "computer-room": [...state2.roomObjects["computer-room"], "key"],
          },
        },
        [gameMessages.keyUpgraded],
      );
    }
    if (destinationId === "pc" && state2.currentRoom === "pc-area") {
      if (object.id !== "floppy") {
        return result(state2, [gameMessages.pcRejectsObject]);
      }
      return result(
        {
          ...state2,
          inventory: removeOne(state2.inventory, "floppy"),
          floppyInserted: true,
        },
        [gameMessages.floppyInserted],
      );
    }
    if (destinationId === "jar" && state2.inventory.includes("jar")) {
      if (!jarItemIds.includes(object.id)) {
        return result(state2, [gameMessages.jarDoesNotFit]);
      }
      return result(
        {
          ...state2,
          inventory: removeOne(state2.inventory, object.id),
          jarContents: [...state2.jarContents, object.id],
        },
        [gameMessages.jarItemAdded],
      );
    }
    return result(state2, [gameMessages.cannotCombine]);
  }
  function depositTreasure(state2, itemId, destination) {
    let roomObjects = withRoomObjects(state2.roomObjects, "treasure-room", [
      ...state2.roomObjects["treasure-room"],
      itemId,
    ]);
    let jarContents = state2.jarContents;
    if (itemId === "jar" && jarContents.length > 0) {
      const detached = detachJarContents(state2, roomObjects, "treasure-room");
      roomObjects = detached.roomObjects;
      jarContents = detached.jarContents;
    }
    const nextState = {
      ...state2,
      inventory: removeOne(state2.inventory, itemId),
      roomObjects,
      jarContents,
    };
    const scoredState = {
      ...nextState,
      score: regularScore(nextState),
    };
    const depositMessage =
      destination === "disposal"
        ? gameMessages.treasureDisposed
        : destination === "mail"
          ? gameMessages.treasureMailed
          : gameMessages.treasureDeposited;
    return result(
      scoredState,
      scoredState.score > state2.score
        ? [`${depositMessage} Your score is now ${String(scoredState.score)} out of 90.`]
        : [depositMessage],
    );
  }
  function unixCommandVerb(command) {
    const verb = command.split(" ")[0] ?? "";
    if (verb === "quit") {
      return "exit";
    }
    return unixCommandIds.includes(verb) ? verb : null;
  }
  function isUnixCommandTransferred(state2, command) {
    const verb = unixCommandVerb(command);
    return verb !== null && verb !== "exit" && verb !== "help" && state2.sentUnixCommands.includes(verb);
  }
  function typeAtComputer(state2) {
    if (state2.currentRoom !== "computer-room") {
      return result(state2, [gameMessages.nothingToTypeOn]);
    }
    if (!state2.computerRepaired) {
      return result(state2, [gameMessages.computerHasNoCpu]);
    }
    return result(
      {
        ...state2,
        mode: "unix",
        pendingPrompt: state2.loggedIn ? null : { kind: "unix-login", field: "username", username: null },
      },
      state2.loggedIn ? [gameMessages.unixPrompt] : [gameMessages.unixLogin],
    );
  }
  function handleUnixCommand(state2, command) {
    if (isUnixCommandTransferred(state2, command)) {
      return result(state2, [gameMessages.commandTransferred]);
    }
    if (command === "exit" || command === "quit") {
      return result(
        {
          ...state2,
          mode: "dungeon",
          pendingPrompt: null,
        },
        [gameMessages.unixExit],
      );
    }
    if (command === "pwd") {
      return result(state2, [unixPath(state2.unixDirectory)]);
    }
    if (command === "ls") {
      return result(state2, [unixListing(state2)]);
    }
    if (command === "help") {
      return result(state2, [gameMessages.unixHelp]);
    }
    if (command.startsWith("cd ")) {
      const directory = command.slice("cd ".length);
      if (directory === "root") {
        return result({ ...state2, unixDirectory: { kind: "root" } }, [unixPath({ kind: "root" })]);
      }
      if (directory === "usr") {
        return result({ ...state2, unixDirectory: { kind: "usr" } }, [unixPath({ kind: "usr" })]);
      }
      if (directory === "home") {
        return result({ ...state2, unixDirectory: { kind: "home" } }, [unixPath({ kind: "home" })]);
      }
      if (directory === "rooms") {
        return result({ ...state2, unixDirectory: { kind: "rooms" } }, [unixPath({ kind: "rooms" })]);
      }
      const roomId = directory.slice("room ".length);
      if (directory.startsWith("room ") && state2.visitedRooms.includes(roomId) && roomsById.has(roomId)) {
        return result(
          {
            ...state2,
            unixDirectory: { kind: "room", roomId },
          },
          [unixPath({ kind: "room", roomId })],
        );
      }
      return result(state2, [gameMessages.noSuchDirectory]);
    }
    if (command === "cat description") {
      return state2.unixDirectory.kind === "room"
        ? result(state2, [getRoom(state2.unixDirectory.roomId).description])
        : result(state2, [gameMessages.fileNotFound]);
    }
    if (command === "cat paper.o" || command === "cat paper.o.z") {
      return state2.unixDirectory.kind === "home"
        ? result(state2, [state2.uncompressed ? gameMessages.paperAscii : gameMessages.asciiFilesOnly])
        : result(state2, [gameMessages.fileNotFound]);
    }
    if (command === "uncompress paper.o" || command === "uncompress paper.o.z") {
      if (state2.unixDirectory.kind !== "home" || state2.uncompressed) {
        return result(state2, [gameMessages.uncompressFailed]);
      }
      return result(
        {
          ...state2,
          uncompressed: true,
          inventory: [...state2.inventory, "paper"],
        },
        [gameMessages.paperRecovered],
      );
    }
    if (command === "ftp gamma") {
      if (!state2.ethernetConnected) {
        return result(state2, [gameMessages.hostNotResponding]);
      }
      return result(
        {
          ...state2,
          mode: "ftp",
          pendingPrompt: { kind: "ftp-login", field: "username", username: null },
        },
        [gameMessages.ftpGreeting],
      );
    }
    if (command === "rlogin gamma") {
      if (!state2.ethernetConnected) {
        return result(state2, [gameMessages.hostNotResponding]);
      }
      return result(
        {
          ...state2,
          pendingPrompt: { kind: "rlogin" },
        },
        [gameMessages.rloginPrompt],
      );
    }
    if (command === "rlogin endgame") {
      if (regularScore(state2) < 90) {
        return result(state2, [gameMessages.notEnoughPoints]);
      }
      const entered = enterRoom(
        {
          ...state2,
          mode: "dungeon",
          pendingPrompt: null,
          endgame: true,
          roomObjects: withRoomObjects(state2.roomObjects, "endgame-treasure-room", ["bill"]),
        },
        "treasure-room",
        "in",
      );
      return {
        ...entered,
        messages: [gameMessages.endgameWelcome, ...entered.messages],
      };
    }
    return state2.sentUnixCommands.includes(command)
      ? result(state2, [gameMessages.commandTransferred])
      : result(state2, [gameMessages.unixCommandNotFound]);
  }
  function completeGammaRlogin(state2) {
    const transferredItems = [...state2.inventory, ...(state2.inventory.includes("jar") ? state2.jarContents : [])];
    const transferred = enterRoom(
      {
        ...state2,
        mode: "dungeon",
        pendingPrompt: null,
        inventory: [],
        jarContents: [],
        roomObjects: withRoomObjects(state2.roomObjects, "computer-room", [
          ...state2.roomObjects["computer-room"],
          ...transferredItems,
        ]),
      },
      "receiving-room",
      "in",
    );
    return {
      ...transferred,
      messages: [gameMessages.rloginGamma, ...transferred.messages],
    };
  }
  function handleFtpCommand(state2, command) {
    if (command === "quit" || command === "exit") {
      return result(
        {
          ...state2,
          mode: "unix",
        },
        [gameMessages.ftpExit],
      );
    }
    if (command === "binary" || command === "type binary") {
      return result({ ...state2, ftpTransferType: "binary" }, [gameMessages.ftpBinary]);
    }
    if (command === "ascii" || command === "type ascii") {
      return result({ ...state2, ftpTransferType: "ascii" }, [gameMessages.ftpAscii]);
    }
    if (command === "help") {
      return result(state2, [gameMessages.ftpHelp]);
    }
    if (command.startsWith("send command ")) {
      const commandName = command.slice("send command ".length);
      if (
        !transferableUnixCommandIds.some((candidate) => candidate === commandName) ||
        state2.sentUnixCommands.includes(commandName)
      ) {
        return result(state2, [gameMessages.fileNotFound]);
      }
      return result(
        {
          ...state2,
          sentUnixCommands: [...state2.sentUnixCommands, commandName],
        },
        [gameMessages.transferComplete],
      );
    }
    if (command.startsWith("send ")) {
      const item = itemsByAlias.get(command.slice("send ".length));
      if (item === void 0 || !state2.inventory.includes(item.id)) {
        return result(state2, [gameMessages.fileNotFound]);
      }
      const additions = [];
      if (state2.ftpTransferType === "binary") {
        additions.push(item.id);
        if (item.id === "jar") {
          additions.push(...state2.jarContents);
        }
      } else if (!state2.roomObjects["receiving-room"].includes("protoplasm")) {
        additions.push("protoplasm");
      }
      return result(
        {
          ...state2,
          inventory: removeOne(state2.inventory, item.id),
          jarContents: item.id === "jar" ? [] : state2.jarContents,
          roomObjects: withRoomObjects(state2.roomObjects, "receiving-room", [
            ...state2.roomObjects["receiving-room"],
            ...additions,
          ]),
        },
        [gameMessages.transferComplete],
      );
    }
    return result(state2, [gameMessages.ftpCommandNotFound]);
  }
  function handleDosCommand(state2, command) {
    if (command === "exit" || command === "quit") {
      return result({ ...state2, mode: "dungeon" }, [gameMessages.dosExit]);
    }
    if (command === "dir" || command === "dir \\") {
      return result(state2, [gameMessages.dosDirectory]);
    }
    if (command === "type foo.txt") {
      return result(
        {
          ...state2,
          combinationKnown: true,
        },
        [gameMessages.dosCombination.replace("{combination}", String(state2.combination))],
      );
    }
    if (command === "type command.com") {
      return result(state2, [gameMessages.dosBinary]);
    }
    if (command.startsWith("type ")) {
      return result(state2, [gameMessages.dosFileNotFound.replace("{file}", command.slice(5).toUpperCase())]);
    }
    if (command === "type") {
      return result(state2, [gameMessages.dosFileRequired]);
    }
    return result(state2, [gameMessages.dosCommandNotFound]);
  }
  function resetPc(state2) {
    if (state2.currentRoom !== "pc-area") {
      return result(state2, [gameMessages.operationNotApplicable]);
    }
    if (!state2.floppyInserted) {
      return result(state2, [gameMessages.pcNoDisk]);
    }
    return result(
      {
        ...state2,
        mode: "dos",
      },
      [gameMessages.dosBoot, gameMessages.dosDirectory],
    );
  }
  function unixPath(directory) {
    if (directory.kind === "root") {
      return "/";
    }
    if (directory.kind === "usr") {
      return "/usr";
    }
    if (directory.kind === "home") {
      return "/usr/toukmond";
    }
    if (directory.kind === "rooms") {
      return "/rooms";
    }
    return `/rooms/${getRoom(directory.roomId).id}`;
  }
  function unixListing(state2) {
    if (state2.unixDirectory.kind === "root") {
      return "drwxr-xr-x usr\ndrwxr-xr-x rooms";
    }
    if (state2.unixDirectory.kind === "usr") {
      return "drwxr-xr-x toukmond";
    }
    if (state2.unixDirectory.kind === "rooms") {
      return state2.visitedRooms.map((roomId) => getRoom(roomId).id).join("\n");
    }
    if (state2.unixDirectory.kind === "room") {
      return [
        "description",
        ...state2.roomObjects[state2.unixDirectory.roomId]
          .filter((itemId) => getItem(itemId).portable)
          .map((itemId) => getItem(itemId).unixFile ?? `${primaryAlias(itemId)}.o`),
      ].join("\n");
    }
    const commands = unixCommandIds.filter((command) => !state2.sentUnixCommands.includes(command));
    return [
      ...commands.map((command) => `-rwxr-xr-x ${command}`),
      state2.uncompressed ? "" : "-rwxr-xr-x paper.o.Z",
      ...state2.inventory.map((itemId) => `-rw-r--r-- ${getItem(itemId).unixFile ?? `${primaryAlias(itemId)}.o`}`),
    ]
      .filter((line) => line.length > 0)
      .join("\n");
  }
  function breakObject(state2, target) {
    if (!state2.inventory.includes("axe")) {
      return result(state2, [gameMessages.noAxe]);
    }
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (state2.inventory.includes(item.id)) {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        [gameMessages.deathByAxe],
      );
    }
    if (!visibleItems(state2).includes(item.id)) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (item.id === "cable" && state2.currentRoom === "gamma-computing-center") {
      const retainedInventory = state2.inventory.includes("key") ? ["key"] : [];
      const gammaItems = state2.inventory.filter((itemId) => itemId !== "key");
      let gammaObjects = withRoomObjects(state2.roomObjects, "gamma-computing-center", [
        ...state2.roomObjects["gamma-computing-center"],
        ...gammaItems,
      ]);
      let jarContents = state2.jarContents;
      if (state2.inventory.includes("jar") && jarContents.length > 0) {
        const detached = detachJarContents(state2, gammaObjects, "gamma-computing-center");
        gammaObjects = detached.roomObjects;
        jarContents = detached.jarContents;
      }
      const transition = enterRoom(
        {
          ...state2,
          inventory: retainedInventory,
          jarContents,
          ethernetConnected: false,
          roomObjects: gammaObjects,
        },
        "computer-room",
        "east",
      );
      return {
        ...transition,
        messages: [gameMessages.cableBroken, ...transition.messages],
      };
    }
    if (item.portable) {
      const brokenState = {
        ...state2,
        roomObjects: withRoomObjects(
          state2.roomObjects,
          state2.currentRoom,
          removeOne(state2.roomObjects[state2.currentRoom], item.id),
        ),
      };
      return result(
        {
          ...brokenState,
          score: regularScore(brokenState),
        },
        [gameMessages.objectBroken],
      );
    }
    return result(
      {
        ...state2,
        inventory: removeOne(state2.inventory, "axe"),
      },
      [gameMessages.axeShattered],
    );
  }
  function dig(state2) {
    if (!state2.inventory.includes("shovel")) {
      return result(state2, [gameMessages.noShovel]);
    }
    const contents = state2.diggables[state2.currentRoom];
    if (contents === null) {
      return result(state2, [gameMessages.nothingToDig]);
    }
    return result(
      {
        ...state2,
        roomObjects: withRoomObjects(state2.roomObjects, state2.currentRoom, [
          ...state2.roomObjects[state2.currentRoom],
          ...contents,
        ]),
        diggables: {
          ...state2.diggables,
          [state2.currentRoom]: null,
        },
      },
      [gameMessages.digSuccess],
    );
  }
  function examine(state2, target) {
    if (target.length === 0) {
      return result(state2, [describeRoom(state2)]);
    }
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    const effectiveItem = item.id === "computer" && state2.currentRoom === "pc-area" ? getItem("pc") : item;
    if (!visibleItems(state2).includes(effectiveItem.id)) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (effectiveItem.id === "gate") {
      if (state2.currentRoom === "building-front") {
        return result(state2, [
          state2.buildingGateOpen ? gameMessages.gateOpenDescription : gameMessages.buildingGateDescription,
        ]);
      }
      if (state2.currentRoom === "main-maple") {
        return result(state2, [gameMessages.museumGateDescription]);
      }
    }
    if (effectiveItem.id === "computer") {
      if (state2.currentRoom === "computer-room") {
        return result(state2, [
          state2.computerRepaired ? gameMessages.computerRunningExamination : effectiveItem.examination,
        ]);
      }
      return result(state2, [
        state2.currentRoom === "gamma-computing-center"
          ? gameMessages.gammaComputerExamination
          : gameMessages.endgameComputerExamination,
      ]);
    }
    if (effectiveItem.id === "bone" && state2.currentRoom === "marine-life-area" && state2.blackLight) {
      return result(state2, [gameMessages.boneClue]);
    }
    if (effectiveItem.id === "soft-ground" && state2.diggables[state2.currentRoom] === null) {
      return result(state2, [gameMessages.softGroundDug]);
    }
    return result(state2, [effectiveItem.examination]);
  }
  function createActions(state2) {
    if (state2.lifecycle !== "playing") {
      return [utilityAction("Restart", "restart")];
    }
    if (state2.pendingPrompt !== null) {
      return createPromptActions(state2);
    }
    if (state2.mode === "unix") {
      return createUnixActions(state2);
    }
    if (state2.mode === "ftp") {
      return createFtpActions(state2);
    }
    if (state2.mode === "dos") {
      return createDosActions();
    }
    const room = getRoom(state2.currentRoom);
    const movementActions = directions2.flatMap((direction) => {
      const destination = room.exits[direction];
      if (destination !== void 0) {
        return [movementAction(state2, direction, destination)];
      }
      if (!room.conditionalExits.includes(direction)) {
        return [];
      }
      return [conditionalAction(state2, direction)];
    });
    const visibleRoomItems = isRoomIlluminated(state2)
      ? [...room.scenery, ...state2.roomObjects[state2.currentRoom]]
      : [];
    const roomActions = visibleRoomItems.flatMap((itemId) => {
      const item = getItem(itemId);
      const actions2 = [];
      if (item.portable) {
        const disabledReason = state2.inBus
          ? "Cannot take items while driving"
          : carriedWeight(state2) + item.weight > state2.capacity
            ? "Your load would be too heavy"
            : null;
        actions2.push(
          roomObjectAction(`Take ${item.name.toLowerCase()}`, `take ${primaryAlias(item.id)}`, item.id, disabledReason),
        );
      }
      if (item.id === "bear") {
        actions2.push(
          roomObjectAction(
            "Feed bear",
            "feed bear",
            item.id,
            state2.inventory.includes("food") ? null : "Requires food",
          ),
        );
      }
      actions2.push(
        roomObjectAction(`Examine ${item.name.toLowerCase()}`, `examine ${primaryAlias(item.id)}`, item.id),
      );
      if (item.id === "trees" || item.id === "bear") {
        actions2.push(
          roomObjectAction(`Shake ${item.name.toLowerCase()} (dangerous)`, `shake ${primaryAlias(item.id)}`, item.id),
        );
      }
      if (item.id === "trees") {
        actions2.push(roomObjectAction("Climb royal palms", "climb tree", item.id));
      }
      if (item.id === "computer" && state2.currentRoom === "computer-room") {
        if (!state2.computerRepaired) {
          actions2.push(
            roomObjectAction(
              "Install computer board",
              "put cpu in computer",
              item.id,
              state2.inventory.includes("cpu") ? null : "Requires computer board",
            ),
          );
        }
        actions2.push(
          roomObjectAction(
            "Type at console",
            "type",
            item.id,
            state2.computerRepaired ? null : "Requires installed computer board",
          ),
        );
      }
      if (item.id === "dial") {
        actions2.push(
          roomObjectAction(
            state2.saunaLevel === 3 ? "Turn dial clockwise (dangerous)" : "Turn dial clockwise",
            "turn dial clockwise",
            item.id,
          ),
        );
        actions2.push(
          roomObjectAction(
            "Turn dial counterclockwise",
            "turn dial counterclockwise",
            item.id,
            state2.saunaLevel === 0 ? "Already at normal temperature" : null,
          ),
        );
      }
      if (item.id === "button") {
        actions2.push(roomObjectAction("Press maze button", "press button", item.id));
        actions2.push(
          roomObjectAction(
            "Put weight on button",
            "put weight on button",
            item.id,
            state2.inventory.includes("weight") ? null : "Requires 10-pound weight",
          ),
        );
      }
      if (item.id === "switch") {
        actions2.push(roomObjectAction("Toggle black light", "press switch", item.id));
      }
      if (item.id === "lake") {
        actions2.push(
          roomObjectAction(
            "Swim across lake",
            "swim",
            item.id,
            state2.inventory.includes("life-preserver") ? null : "Requires life preserver",
          ),
        );
      }
      if (item.id === "bed") {
        actions2.push(roomObjectAction("Sleep", "sleep", item.id));
      }
      if (item.id === "urinal") {
        actions2.push(
          roomObjectAction("Urinate", "urinate", item.id, state2.needsUrination ? null : "You do not need to urinate"),
        );
        actions2.push(roomObjectAction("Flush urinal", "flush", item.id));
      }
      if (item.id === "box") {
        actions2.push(
          roomObjectAction(
            "Put key in upgrade box",
            "put key in box",
            item.id,
            state2.inventory.includes("key") ? null : "Requires brass key",
          ),
        );
      }
      if (item.id === "cable") {
        actions2.push(
          roomObjectAction(
            "Break ethernet cable",
            "break cable",
            item.id,
            state2.inventory.includes("axe") ? null : "Requires axe",
          ),
        );
      }
      if (item.id === "pc") {
        actions2.push(
          roomObjectAction(
            "Insert floppy disk",
            "put floppy in pc",
            item.id,
            state2.floppyInserted
              ? "Floppy disk already inserted"
              : state2.inventory.includes("floppy")
                ? null
                : "Requires floppy disk",
          ),
        );
        actions2.push(
          roomObjectAction("Reset PC", "reset", item.id, state2.floppyInserted ? null : "Insert the floppy disk first"),
        );
      }
      return actions2;
    });
    const inventoryActions = state2.inventory.flatMap((itemId) => {
      const item = getItem(itemId);
      const actions2 = [
        inventoryObjectAction(`Examine ${item.name.toLowerCase()}`, `examine ${primaryAlias(item.id)}`, item.id),
        inventoryObjectAction(
          `Drop ${item.name.toLowerCase()}`,
          `drop ${primaryAlias(item.id)}`,
          item.id,
          state2.inBus ? "Cannot drop items while driving" : null,
        ),
      ];
      if (item.id === "food") {
        actions2.push(inventoryObjectAction("Eat food", "eat food", item.id));
      }
      if (state2.inventory.includes("jar") && item.id !== "jar" && jarItemIds.includes(item.id)) {
        actions2.push(
          inventoryObjectAction(
            `Put ${item.name.toLowerCase()} in jar`,
            `put ${primaryAlias(item.id)} in jar`,
            item.id,
          ),
        );
      }
      if (item.id === "jar") {
        for (const containedId of state2.jarContents) {
          const contained = getItem(containedId);
          actions2.push(
            inventoryObjectAction(
              `Take ${contained.name.toLowerCase()} from jar`,
              `take ${primaryAlias(containedId)}`,
              "jar",
            ),
          );
        }
      }
      if (room.scenery.includes("chute")) {
        actions2.push(
          inventoryObjectAction(
            `Put ${item.name.toLowerCase()} in chute`,
            `put ${primaryAlias(item.id)} in chute`,
            item.id,
          ),
        );
      }
      if (room.scenery.includes("urinal")) {
        actions2.push(
          inventoryObjectAction(
            `Put ${item.name.toLowerCase()} in urinal`,
            `put ${primaryAlias(item.id)} in urinal`,
            item.id,
          ),
        );
      }
      if (room.scenery.includes("mail")) {
        actions2.push(
          inventoryObjectAction(
            `Mail ${item.name.toLowerCase()}`,
            `put ${primaryAlias(item.id)} in drop`,
            item.id,
            state2.mailRestricted ? "Mail service is unavailable after boarding the bus" : null,
          ),
        );
      }
      if (room.scenery.includes("disposal")) {
        actions2.push(
          inventoryObjectAction(
            `Put ${item.name.toLowerCase()} in disposal`,
            `put ${primaryAlias(item.id)} in disposal`,
            item.id,
          ),
        );
      }
      return actions2;
    });
    const utilityActions = [];
    if (state2.diggables[state2.currentRoom] !== null) {
      utilityActions.push(utilityAction("Dig", "dig", state2.inventory.includes("shovel") ? null : "Requires shovel"));
    }
    if (state2.roomObjects[state2.currentRoom].filter((itemId) => getItem(itemId).portable).length > 1) {
      utilityActions.push(
        utilityAction("Take all portable items", "take all", state2.inBus ? "Cannot take items while driving" : null),
      );
    }
    utilityActions.push(utilityAction("Score", "score"), utilityAction("Help", "help"));
    return [...movementActions, ...roomActions, ...inventoryActions, ...utilityActions];
  }
  function createPromptActions(state2) {
    const prompt = state2.pendingPrompt;
    if (prompt === null) {
      throw new Error("Cannot create prompt actions without a pending prompt.");
    }
    if (prompt.kind === "unix-login") {
      const values = prompt.field === "username" ? ["toukmond", "anonymous", "guest"] : ["robert", "worms", "guest"];
      return [
        ...values.map((value) => promptAction(value, `login ${prompt.field} ${value}`)),
        promptAction("Cancel", "cancel login"),
      ];
    }
    if (prompt.kind === "ftp-login") {
      const values = prompt.field === "username" ? ["anonymous", "toukmond", "guest"] : ["foo", "reader", "guest"];
      return [
        ...values.map((value) => promptAction(value, `ftp ${prompt.field} ${value}`)),
        promptAction("Cancel", "cancel login"),
      ];
    }
    if (prompt.kind === "rlogin") {
      return [
        ...["worms", "robert", "guest"].map((value) => promptAction(value, `rlogin password ${value}`)),
        promptAction("Cancel", "cancel login"),
      ];
    }
    if (prompt.kind === "question") {
      return getQuestion(prompt.questionId).choices.map((choice, index) =>
        promptAction(choice, `answer ${String(index)}`),
      );
    }
    const enteredLength = prompt.entered.length;
    const digitActions = Array.from({ length: 10 }, (_, digit) =>
      promptAction(
        `Digit ${String(digit)}`,
        `digit ${String(digit)}`,
        enteredLength >= 3 ? "Combination already has three digits" : null,
      ),
    );
    return [
      ...digitActions,
      promptAction("Unlock door", "submit combination", enteredLength === 3 ? null : "Enter all three digits"),
      promptAction("Clear combination", "clear combination"),
      promptAction("Cancel combination", "cancel combination"),
    ];
  }
  function createUnixActions(state2) {
    const actions2 = [
      promptAction("List files", "ls"),
      promptAction("Show path", "pwd"),
      promptAction("Root directory", "cd root"),
      promptAction("User directory", "cd usr"),
      promptAction("Home directory", "cd home"),
      promptAction("Rooms directory", "cd rooms"),
      promptAction("FTP to Gamma", "ftp gamma", state2.ethernetConnected ? null : "Network unavailable"),
      promptAction("Remote login to Gamma", "rlogin gamma", state2.ethernetConnected ? null : "Network unavailable"),
      promptAction(
        "Remote login to endgame",
        "rlogin endgame",
        regularScore(state2) === 90 ? null : "Requires 90 points",
      ),
      promptAction("Help", "help"),
      promptAction("Exit console", "exit"),
    ];
    if (state2.unixDirectory.kind === "home") {
      actions2.splice(
        1,
        0,
        promptAction("Uncompress paper", "uncompress paper.o.z", state2.uncompressed ? "Already uncompressed" : null),
        promptAction("Read paper", "cat paper.o", state2.uncompressed ? null : "Uncompress paper first"),
      );
    }
    if (state2.unixDirectory.kind === "rooms") {
      for (const roomId of state2.visitedRooms) {
        actions2.push(promptAction(`Open ${getRoom(roomId).name}`, `cd room ${roomId}`));
      }
    }
    if (state2.unixDirectory.kind === "room") {
      actions2.push(promptAction("Read room description", "cat description"));
    }
    return actions2
      .filter((action) => !isUnixCommandTransferred(state2, action.command))
      .map((action) => ({ ...action, category: "utility" }));
  }
  function createFtpActions(state2) {
    const actions2 = [
      promptAction("ASCII transfer", "ascii"),
      promptAction("Binary transfer", "binary"),
      promptAction("FTP help", "help"),
      promptAction("Quit FTP", "quit"),
    ];
    for (const itemId of state2.inventory) {
      const item = getItem(itemId);
      actions2.push(promptAction(`Send ${item.name}`, `send ${primaryAlias(itemId)}`));
    }
    for (const command of transferableUnixCommandIds) {
      if (!state2.sentUnixCommands.includes(command)) {
        actions2.push(promptAction(`Send command ${command}`, `send command ${command}`));
      }
    }
    return actions2.map((action) => ({ ...action, category: "utility" }));
  }
  function createDosActions() {
    return [
      promptAction("List disk", "dir"),
      promptAction("Read foo.txt", "type foo.txt"),
      promptAction("Read command.com", "type command.com"),
      promptAction("Exit DOS", "exit"),
    ].map((action) => ({ ...action, category: "utility" }));
  }
  function movementAction(state2, direction, destination) {
    const dangerous = !isRoomIlluminated(state2);
    const driving = state2.inBus;
    const busBlocked = state2.inBus && !isTownRoom(destination);
    return {
      label: dangerous
        ? `${directionLabels[direction]} (dangerous)`
        : driving
          ? `Drive ${directionLabels[direction].toLowerCase()}`
          : directionLabels[direction],
      command: direction,
      spokenAction: `${driving ? "You drive" : "You head"} ${direction}.${dangerous ? " This is dangerous." : ""}`,
      category: "movement",
      targetScope: "movement",
      targetId: destination,
      disabledReason: busBlocked ? "The bus cannot leave the town" : null,
    };
  }
  function conditionalAction(state2, direction) {
    if (state2.currentRoom === "treasure-room") {
      return state2.endgame
        ? movementAction(state2, direction, "endgame-hallway-one")
        : {
            label: "North endgame door",
            command: direction,
            spokenAction: "You try the north endgame door.",
            category: "movement",
            targetScope: "movement",
            targetId: "endgame-hallway-one",
            disabledReason: "Requires 90-point endgame access",
          };
    }
    if (state2.currentRoom === "building-front") {
      return {
        label: state2.buildingGateOpen
          ? `${directionLabels[direction]} (beyond gate)`
          : `Unlock gate (${directionLabels[direction].toLowerCase()})`,
        command: direction,
        spokenAction: state2.buildingGateOpen
          ? direction === "in"
            ? "You head inside the old building."
            : `You head ${direction} toward the old building.`
          : direction === "in"
            ? "You try the key in the gate ahead."
            : `You try the key in the gate to the ${direction}.`,
        category: "movement",
        targetScope: "movement",
        targetId: "old-building-hallway",
        disabledReason: state2.inventory.includes("key") ? null : "Requires brass key",
      };
    }
    if (state2.currentRoom === "main-maple" && direction === "northwest") {
      return {
        label: "Northwest through the museum gate",
        command: direction,
        spokenAction: "You approach the gate to the museum.",
        category: "movement",
        targetScope: "movement",
        targetId: "museum-entrance",
        disabledReason: state2.inBus ? null : "The gate opens only for the bus",
      };
    }
    if (state2.currentRoom === "fifth-oaktree" && direction === "east") {
      return {
        label: "East over the cliff (dangerous)",
        command: direction,
        spokenAction: "You drive or walk toward the cliff. This is dangerous.",
        category: "movement",
        targetScope: "movement",
        targetId: null,
        disabledReason: null,
      };
    }
    if (state2.currentRoom === "classroom" && direction === "east") {
      return {
        label: "East exit (locked)",
        command: direction,
        spokenAction: "You try the classroom exit.",
        category: "movement",
        targetScope: "movement",
        targetId: null,
        disabledReason: "The door is locked",
      };
    }
    if (state2.currentRoom === "vermont-station" && direction === "in") {
      return {
        label: "Board subway train",
        command: direction,
        spokenAction: "You board the train.",
        category: "movement",
        targetScope: "movement",
        targetId: "museum-station",
        disabledReason: null,
      };
    }
    if (isTownRoom(state2.currentRoom) && direction === "in") {
      const busHere = roomHasObject(state2, "bus");
      return {
        label: state2.inBus ? "Board bus (already aboard)" : "Board bus",
        command: direction,
        spokenAction: "You board the bus and take the driver's seat.",
        category: "movement",
        targetScope: "movement",
        targetId: state2.currentRoom,
        disabledReason: state2.inBus
          ? "Already aboard"
          : !busHere
            ? "No bus here"
            : state2.inventory.includes("license")
              ? null
              : "Requires bus license",
      };
    }
    if (isTownRoom(state2.currentRoom) && direction === "out") {
      return {
        label: "Leave bus",
        command: direction,
        spokenAction: "You step off the bus.",
        category: "movement",
        targetScope: "movement",
        targetId: state2.currentRoom,
        disabledReason: state2.inBus ? null : "Already off the bus",
      };
    }
    if (state2.currentRoom === "bear-hangout") {
      const bearPresent = roomHasObject(state2, "bear");
      return {
        label: bearPresent ? `${directionLabels[direction]} (dangerous)` : directionLabels[direction],
        command: direction,
        spokenAction: bearPresent ? `You head ${direction}. This is dangerous.` : `You head ${direction}.`,
        category: "movement",
        targetScope: "movement",
        targetId: null,
        disabledReason: bearPresent ? null : gameMessages.cannotGo,
      };
    }
    if (state2.currentRoom === "old-building-hallway" && direction === "north") {
      const canEnter = state2.keyLevel > 0 && state2.inventory.includes("key");
      return {
        label: "North door",
        command: direction,
        spokenAction: "You try the north door.",
        category: "movement",
        targetScope: "movement",
        targetId: "meadow",
        disabledReason: canEnter ? null : "Requires upgraded brass key",
      };
    }
    if (state2.currentRoom === "weight-room" && direction === "down") {
      return movementAction(state2, direction, "maze-button-room");
    }
    if (state2.currentRoom === "maze-button-room") {
      if (direction === "northwest") {
        return {
          label: "Northwest passage",
          command: direction,
          spokenAction: "You enter the northwest passage.",
          category: "movement",
          targetScope: "movement",
          targetId: "maze-northwest",
          disabledReason: state2.mazeWeightOnButton ? null : "Requires weight on button",
        };
      }
      if (direction === "up") {
        return {
          label: "Up the ladder",
          command: direction,
          spokenAction: "You climb back up the ladder.",
          category: "movement",
          targetScope: "movement",
          targetId: "weight-room",
          disabledReason: state2.mazeWeightOnButton ? "Weight is holding the passage open" : null,
        };
      }
    }
    if (state2.currentRoom === "reception-area" && direction === "south") {
      const fatal = state2.saunaLevel === 3;
      return {
        label: fatal ? `${directionLabels[direction]} (dangerous)` : directionLabels[direction],
        command: direction,
        spokenAction: fatal
          ? "You leave the health and fitness center. The overheating building is about to explode. This is dangerous."
          : "You leave the health and fitness center.",
        category: "movement",
        targetScope: "movement",
        targetId: "health-club-front",
        disabledReason: null,
      };
    }
    if (
      (state2.currentRoom === "lakefront-north" && (direction === "south" || direction === "in")) ||
      (state2.currentRoom === "lakefront-south" && (direction === "north" || direction === "in"))
    ) {
      return {
        label: direction === "in" ? "Swim to the opposite shore" : `${directionLabels[direction]} across the lake`,
        command: direction,
        spokenAction: "You swim toward the opposite shore.",
        category: "movement",
        targetScope: "movement",
        targetId: state2.currentRoom === "lakefront-north" ? "lakefront-south" : "lakefront-north",
        disabledReason: state2.inventory.includes("life-preserver") ? null : "Requires life preserver",
      };
    }
    if (state2.currentRoom === "cave-entrance" && (direction === "south" || direction === "in")) {
      return {
        label: direction === "in" ? "Enter the cave" : "South into the cave",
        command: direction,
        spokenAction: "You enter the cave. The passage behind you will collapse.",
        category: "movement",
        targetScope: "movement",
        targetId: "misty-room",
        disabledReason: null,
      };
    }
    if (state2.currentRoom === "north-end-cave-passage" && direction === "west") {
      return {
        label: "Locked west door",
        command: direction,
        spokenAction: "You approach the locked computing-center door.",
        category: "movement",
        targetScope: "movement",
        targetId: "gamma-computing-center",
        disabledReason: null,
      };
    }
    if (state2.currentRoom === "red-room" && direction === "down") {
      if (roomHasObject(state2, "towel")) {
        return {
          label: "Down through the hole",
          command: direction,
          spokenAction: "You try to move through the hidden hole.",
          category: "movement",
          targetScope: "movement",
          targetId: "long-hallway-middle",
          disabledReason: "Take the towel to reveal the passage",
        };
      }
      return movementAction(state2, direction, "long-hallway-middle");
    }
    return movementAction(state2, direction, state2.currentRoom);
  }
  function roomObjectAction(label, command, targetId, disabledReason = null) {
    return objectAction(label, command, targetId, "room", disabledReason);
  }
  function inventoryObjectAction(label, command, targetId, disabledReason = null) {
    return objectAction(label, command, targetId, "inventory", disabledReason);
  }
  function objectAction(label, command, targetId, targetScope, disabledReason) {
    const itemName = getItem(targetId).name.toLowerCase();
    const dangerWarning = label.includes("(dangerous)") ? " This is dangerous." : "";
    return {
      label,
      command,
      spokenAction: createObjectSpokenAction(label, command, itemName, dangerWarning),
      category: "object",
      targetScope,
      targetId,
      disabledReason,
    };
  }
  function createObjectSpokenAction(label, command, itemName, dangerWarning) {
    const specialSpokenActions = {
      "put cpu in computer": "You install the computer board in the VAX computer.",
      "turn dial clockwise": `You turn the sauna dial clockwise.${dangerWarning}`,
      "turn dial counterclockwise": "You turn the sauna dial counterclockwise.",
      type: "You type at the VAX console.",
      swim: "You swim across the lake.",
      sleep: "You lie down on the bed and sleep.",
      urinate: "You use the urinal.",
      flush: "You flush the urinal.",
      "put floppy in pc": "You insert the floppy disk into the PC.",
      reset: "You reset the PC.",
      "put weight on button": "You put the weight on the maze button.",
      "put key in box": "You place the brass key in the upgrade box.",
    };
    const specialSpokenAction = specialSpokenActions[command];
    if (specialSpokenAction !== void 0) {
      return specialSpokenAction;
    }
    if (command.endsWith(" in chute")) {
      return `You put the ${itemName} in the treasure chute.`;
    }
    if (command.endsWith(" in urinal")) {
      return `You put the ${itemName} in the urinal.`;
    }
    if (command.endsWith(" in jar")) {
      return `You put the ${itemName} in the jar.`;
    }
    if (command.endsWith(" in disposal")) {
      return `You put the ${itemName} in the garbage disposal.`;
    }
    if (command.endsWith(" in drop")) {
      return `You mail the ${itemName} at the post office.`;
    }
    if (label.includes("from jar")) {
      return `You ${label.toLowerCase()}.`;
    }
    const verb = label.split(" ", 1)[0]?.toLowerCase() ?? "inspect";
    return `You ${verb} the ${itemName}.${dangerWarning}`;
  }
  function utilityAction(label, command, disabledReason = null) {
    const spokenActions = {
      Restart: "You begin the adventure again.",
      Look: "You look carefully around.",
      Inventory: "You check your inventory.",
      Dig: "You dig into the ground.",
      Score: "You check your score.",
      Help: "You ask for guidance.",
      Clear: "You clear the message panel.",
      Save: "You try to save the game.",
      Restore: "You try to restore the game.",
    };
    return {
      label,
      command,
      spokenAction: spokenActions[label] ?? `You choose ${label.toLowerCase()}.`,
      category: "utility",
      targetScope: "utility",
      targetId: null,
      disabledReason,
    };
  }
  function promptAction(label, command, disabledReason = null) {
    return {
      label,
      command,
      spokenAction: label.startsWith("Digit")
        ? `You enter ${label.slice("Digit ".length)}.`
        : `You choose ${label.toLowerCase()}.`,
      category: "prompt",
      targetScope: "utility",
      targetId: null,
      disabledReason,
    };
  }
  function createLocationSegments(state2, actions2) {
    const room = getRoom(state2.currentRoom);
    const displayedMovementActions = displayMovementActions(state2, actions2);
    const roomDirections = new Set(
      directions2.filter((direction) => displayedMovementActions.some((action) => action.command === direction)),
    );
    const movementActions = /* @__PURE__ */ new Map();
    const movementPreviews = /* @__PURE__ */ new Map();
    for (const direction of roomDirections) {
      const action = actions2.find((candidate) => candidate.category === "movement" && candidate.command === direction);
      if (action !== void 0) {
        movementActions.set(direction, action);
      }
      const actionDestination = roomDefinitions.find((candidate) => candidate.id === action?.targetId)?.id;
      const destination = room.exits[direction] ?? (actionDestination === room.id ? void 0 : actionDestination);
      movementPreviews.set(
        direction,
        destination !== void 0 && state2.visitedRooms.includes(destination)
          ? createExploredPreview(destination, state2.roomSnapshots[destination])
          : createFogPreview(),
      );
    }
    const roomItems = (
      isRoomIlluminated(state2) ? [...room.scenery, ...state2.roomObjects[state2.currentRoom]] : []
    ).map((itemId) => {
      const item = getItem(itemId);
      const itemActions = actions2.filter(
        (action) => action.category === "object" && action.targetScope === "room" && action.targetId === item.id,
      );
      return {
        item,
        itemActions,
        display: `${item.glyph} ${item.name}`,
      };
    });
    const busNotice = "You are driving the bus.";
    const pitchDarkNotice = "[Pitch dark - movement is deadly]";
    const boxWidth = Math.max(
      42,
      ...roomItems.map(({ display }) => display.length + 6),
      ...(state2.inBus ? [busNotice.length + 4] : []),
      room.name.length + 8,
    );
    const innerWidth = boxWidth - 4;
    const border = `+${"-".repeat(boxWidth - 2)}+`;
    const contentRows = [
      {
        segments: [textSegment(`@ ${room.name.toUpperCase()}`)],
        textLength: room.name.length + 2,
      },
      { segments: [textSegment("")], textLength: 0 },
      ...(isRoomIlluminated(state2)
        ? []
        : [
            {
              segments: [textSegment(pitchDarkNotice)],
              textLength: pitchDarkNotice.length,
            },
          ]),
      ...(state2.inBus ? [{ segments: [textSegment(busNotice)], textLength: busNotice.length }] : []),
      ...roomItems.map(({ item, itemActions, display }) => ({
        segments:
          itemActions.length > 0 ? [itemSegment(display, item.id, item.name, itemActions)] : [textSegment(display)],
        textLength: display.length,
      })),
    ];
    const boxRows = [
      [textSegment(border)],
      ...contentRows.map(({ segments, textLength }) => [
        textSegment("| "),
        ...segments,
        textSegment(`${" ".repeat(Math.max(0, innerWidth - textLength))} |`),
      ]),
      [textSegment(border)],
    ];
    const sideRoadWidth = 4;
    const rows = [];
    rows.push(...createCompassRows("top", roomDirections, movementActions, movementPreviews, sideRoadWidth, boxWidth));
    boxRows.forEach((line, index) => {
      const isRoadRow = index === 1;
      const row = [];
      if (isRoadRow && roomDirections.has("west")) {
        row.push(directionalSegment("W", "west", movementActions, movementPreviews), textSegment(" - "));
      } else {
        row.push(textSegment(" ".repeat(sideRoadWidth)));
      }
      row.push(...line);
      if (isRoadRow && roomDirections.has("east")) {
        row.push(textSegment(" - "), directionalSegment("E", "east", movementActions, movementPreviews));
      } else {
        row.push(textSegment(" ".repeat(sideRoadWidth)));
      }
      rows.push(row);
    });
    rows.push(
      ...createCompassRows("bottom", roomDirections, movementActions, movementPreviews, sideRoadWidth, boxWidth),
    );
    const specialDirections = ["up", "down", "in", "out"].filter((direction) => roomDirections.has(direction));
    if (specialDirections.length > 0) {
      const row = [];
      specialDirections.forEach((direction, index) => {
        if (index > 0) {
          row.push(textSegment(" / "));
        }
        row.push(directionalSegment(direction.toUpperCase(), direction, movementActions, movementPreviews));
      });
      rows.push(row);
    }
    return rows.map((row) => trimTrailingSpaces(row));
  }
  function displayMovementActions(state2, actions2) {
    const room = getRoom(state2.currentRoom);
    const movementActions = actions2.filter((action) => action.category === "movement");
    if (room.region === "Maze" || isTownRoom(room.id)) {
      return movementActions;
    }
    const preferredByDestination = /* @__PURE__ */ new Map();
    for (const action of movementActions) {
      if (action.targetId === null) {
        continue;
      }
      const current = preferredByDestination.get(action.targetId);
      if (current === void 0 || movementDisplayPriority(room, action) < movementDisplayPriority(room, current)) {
        preferredByDestination.set(action.targetId, action);
      }
    }
    return movementActions.filter(
      (action) => action.targetId === null || preferredByDestination.get(action.targetId) === action,
    );
  }
  function movementDisplayPriority(room, action) {
    const destination = roomDefinitions.find((candidate) => candidate.id === action.targetId);
    if (destination !== void 0 && destination.id !== room.id) {
      const horizontal = Math.sign(destination.layout.x - room.layout.x);
      const vertical = Math.sign(destination.layout.y - room.layout.y);
      const layoutDirection =
        vertical < 0
          ? horizontal < 0
            ? "northwest"
            : horizontal > 0
              ? "northeast"
              : "north"
          : vertical > 0
            ? horizontal < 0
              ? "southwest"
              : horizontal > 0
                ? "southeast"
                : "south"
            : horizontal < 0
              ? "west"
              : horizontal > 0
                ? "east"
                : null;
      if (layoutDirection === action.command) {
        return 0;
      }
    }
    return action.command === "in" || action.command === "out" ? 2 : 1;
  }
  function createCompassRows(side, roomDirections, movementActions, movementPreviews, sideWidth, boxWidth) {
    const definitions =
      side === "top"
        ? [
            ["northwest", "NW", "\\"],
            ["north", "N", "|"],
            ["northeast", "NE", "/"],
          ]
        : [
            ["southwest", "SW", "/"],
            ["south", "S", "|"],
            ["southeast", "SE", "\\"],
          ];
    const available = definitions.filter(([direction]) => roomDirections.has(direction));
    if (available.length === 0) {
      return [];
    }
    const width = sideWidth * 2 + boxWidth;
    const positions = [sideWidth + 2, sideWidth + Math.floor(boxWidth / 2), sideWidth + boxWidth - 3];
    const labels = " ".repeat(width).split("");
    const roads = " ".repeat(width).split("");
    const labelRanges = [];
    definitions.forEach(([direction, label, road], index) => {
      if (!roomDirections.has(direction)) {
        return;
      }
      const position = positions[index];
      if (position === void 0) {
        return;
      }
      const labelPosition =
        direction === "northwest" || direction === "southwest"
          ? position - 2
          : direction === "northeast" || direction === "southeast"
            ? position + 2
            : position;
      for (let offset = 0; offset < label.length; offset += 1) {
        const character = label.charAt(offset);
        if (labelPosition + offset >= 0 && labelPosition + offset < labels.length) {
          labels[labelPosition + offset] = character;
        }
      }
      roads[position] = road;
      labelRanges.push({ start: labelPosition, end: labelPosition + label.length, direction });
    });
    const labelRow = segmentTextWithActions(labels.join(""), labelRanges, movementActions, movementPreviews);
    const roadRow = [textSegment(roads.join(""))];
    return side === "top" ? [labelRow, roadRow] : [roadRow, labelRow];
  }
  function segmentTextWithActions(text, ranges, movementActions, movementPreviews) {
    const row = [];
    let cursor = 0;
    for (const range of [...ranges].sort((left, right) => left.start - right.start)) {
      if (range.start > cursor) {
        row.push(textSegment(text.slice(cursor, range.start)));
      }
      const token = text.slice(range.start, range.end);
      row.push(directionalSegment(token, range.direction, movementActions, movementPreviews));
      cursor = range.end;
    }
    if (cursor < text.length) {
      row.push(textSegment(text.slice(cursor)));
    }
    return row;
  }
  function directionalSegment(text, direction, movementActions, movementPreviews) {
    const action = movementActions.get(direction);
    const preview = movementPreviews.get(direction);
    return action === void 0 || preview === void 0 ? textSegment(text) : { kind: "movement", text, action, preview };
  }
  function textSegment(text) {
    return { kind: "text", text };
  }
  function itemSegment(text, itemId, name, actions2) {
    return { kind: "item", text, itemId, name, actions: actions2, category: getItem(itemId).category };
  }
  function trimTrailingSpaces(row) {
    const trimmed = [...row];
    while (trimmed.length > 0) {
      const last = trimmed[trimmed.length - 1];
      if (last?.kind !== "text") {
        break;
      }
      const text = last.text.replace(/ +$/, "");
      if (text.length === 0) {
        trimmed.pop();
        continue;
      }
      if (text !== last.text) {
        trimmed[trimmed.length - 1] = { kind: "text", text };
      }
      break;
    }
    return trimmed;
  }
  var minimapNearbyRoomLimit = 6;
  function createMinimap(state2, currentLocationRows) {
    const xSpacing = 2;
    const ySpacing = 2;
    const discoveredRooms = roomDefinitions.filter((room) => state2.visitedRooms.includes(room.id));
    const currentRoom = getRoom(state2.currentRoom);
    const discoveredIds = new Set(discoveredRooms.map((room) => room.id));
    const directNeighborIds = /* @__PURE__ */ new Set();
    for (const roomId of Object.values(currentRoom.exits)) {
      if (roomId !== currentRoom.id && discoveredIds.has(roomId)) {
        directNeighborIds.add(roomId);
      }
    }
    for (const room of discoveredRooms) {
      if (room.id !== currentRoom.id && Object.values(room.exits).includes(currentRoom.id)) {
        directNeighborIds.add(room.id);
      }
    }
    const byDistanceFromCurrent = (left, right) => {
      const distanceDifference = layoutDistance(currentRoom, left) - layoutDistance(currentRoom, right);
      return distanceDifference === 0 ? left.legacyId - right.legacyId : distanceDifference;
    };
    const nearbyRooms = discoveredRooms
      .filter((room) => room.id !== currentRoom.id)
      .sort((left, right) => {
        const leftIsNeighbor = directNeighborIds.has(left.id) ? 0 : 1;
        const rightIsNeighbor = directNeighborIds.has(right.id) ? 0 : 1;
        return leftIsNeighbor - rightIsNeighbor || byDistanceFromCurrent(left, right);
      });
    const visibleRooms = [currentRoom, ...nearbyRooms].slice(0, minimapNearbyRoomLimit + 1);
    const visibleIds = new Set(visibleRooms.map((room) => room.id));
    const minX = Math.min(...visibleRooms.map((room) => room.layout.x));
    const minY = Math.min(...visibleRooms.map((room) => room.layout.y));
    const maxX = Math.max(...visibleRooms.map((room) => room.layout.x));
    const maxY = Math.max(...visibleRooms.map((room) => room.layout.y));
    const width = (maxX - minX) * xSpacing + 1;
    const height = (maxY - minY) * ySpacing + 1;
    const grid = Array.from({ length: height }, () => " ".repeat(width).split(""));
    const position = (room) => ({
      x: (room.layout.x - minX) * xSpacing,
      y: (room.layout.y - minY) * ySpacing,
    });
    for (const room of visibleRooms) {
      for (const destinationId of Object.values(room.exits)) {
        if (!visibleIds.has(destinationId)) {
          continue;
        }
        const destination = roomsById.get(destinationId);
        if (destination !== void 0) {
          drawConnection(grid, position(room), position(destination));
        }
      }
    }
    const markers = [];
    for (const room of visibleRooms) {
      const point = position(room);
      const current = room.id === state2.currentRoom;
      const glyph = current ? "@" : "#";
      setMapCell(grid, point.x, point.y, glyph);
      const artRows = current ? currentLocationRows : state2.roomSnapshots[room.id];
      markers.push({
        ...createExploredPreview(room.id, artRows),
        roomId: room.id,
        glyph,
        row: point.y,
        column: point.x,
        current,
      });
    }
    return {
      rows: grid.map((row) => row.join("").trimEnd()),
      markers,
    };
  }
  function layoutDistance(source, destination) {
    const deltaX = source.layout.x - destination.layout.x;
    const deltaY = source.layout.y - destination.layout.y;
    return Math.hypot(deltaX, deltaY);
  }
  function createExploredPreview(roomId, artRows) {
    const room = getRoom(roomId);
    return {
      explored: true,
      roomId,
      name: room.name,
      artRows,
      tooltip:
        artRows === null
          ? `${room.name}

No departure view was recorded for this location.`
          : `${room.name}

${artRows.join("\n")}`,
    };
  }
  function createFogPreview() {
    return {
      explored: false,
      roomId: null,
      name: "Unexplored location",
      artRows: null,
      tooltip: `Unexplored location

${fogPreviewArtRows.join("\n")}`,
    };
  }
  function drawConnection(grid, source, destination) {
    const left = source.x <= destination.x ? source : destination;
    const right = source.x <= destination.x ? destination : source;
    const deltaX = right.x - left.x;
    const deltaY = right.y - left.y;
    if (deltaX === 0) {
      const start = Math.min(source.y, destination.y);
      const end = Math.max(source.y, destination.y);
      for (let y = start + 1; y < end; y += 1) {
        setMapCell(grid, source.x, y, "|");
      }
      return;
    }
    if (deltaY === 0) {
      setMapCell(grid, left.x + deltaX / 2, left.y, "-");
      return;
    }
    setMapCell(grid, left.x + deltaX / 2, (left.y + right.y) / 2, deltaY < 0 ? "/" : "\\");
  }
  function setMapCell(grid, x, y, glyph) {
    const row = grid[y];
    if (row === void 0 || !Number.isInteger(x) || !Number.isInteger(y) || row[x] === void 0) {
      throw new Error(`Invalid minimap coordinate (${String(x)}, ${String(y)}).`);
    }
    row[x] = glyph;
  }
  function visibleItems(state2) {
    const room = getRoom(state2.currentRoom);
    return [...state2.inventory, ...room.scenery, ...state2.roomObjects[state2.currentRoom]];
  }
  function isRoomIlluminated(state2) {
    const room = getRoom(state2.currentRoom);
    return (
      room.naturallyLit || state2.inventory.includes("lamp") || state2.roomObjects[state2.currentRoom].includes("lamp")
    );
  }
  function roomHasObject(state2, itemId) {
    return state2.roomObjects[state2.currentRoom].includes(itemId);
  }
  function isTownRoom(roomId) {
    const legacyId = getRoom(roomId).legacyId;
    return legacyId >= 58 && legacyId <= 83;
  }
  function moveBus(state2, destination) {
    const withoutBus = removeOne(state2.roomObjects[state2.currentRoom], "bus");
    return {
      ...state2,
      roomObjects: {
        ...withRoomObjects(state2.roomObjects, state2.currentRoom, withoutBus),
        [destination]: [...state2.roomObjects[destination], "bus"],
      },
    };
  }
  function carriedWeight(state2) {
    const inventoryWeight = state2.inventory.reduce((total, itemId) => total + getItem(itemId).weight, 0);
    return state2.inventory.includes("jar")
      ? inventoryWeight + state2.jarContents.reduce((total, itemId) => total + getItem(itemId).weight, 0)
      : inventoryWeight;
  }
  function regularScore(state2) {
    if (state2.roomObjects["treasure-room"].includes("urine")) {
      return 0;
    }
    return state2.roomObjects["treasure-room"].reduce((total, itemId) => total + getItem(itemId).points, 0);
  }
  function endgameScore(state2) {
    return state2.roomObjects["endgame-treasure-room"].reduce((total, itemId) => total + getItem(itemId).points, 0);
  }
  function removeOne(values, value) {
    const index = values.indexOf(value);
    return index < 0 ? [...values] : [...values.slice(0, index), ...values.slice(index + 1)];
  }
  function saunaDescription(level) {
    const descriptions = [
      gameMessages.saunaNormal,
      gameMessages.saunaLukewarmDescription,
      gameMessages.saunaHotDescription,
      gameMessages.saunaVeryHotDescription,
      gameMessages.saunaBurning,
    ];
    const description = descriptions[level];
    if (description === void 0) {
      throw new Error(`Invalid sauna level "${String(level)}".`);
    }
    return description;
  }
  function saunaHeatMessage(level) {
    if (level === 0) {
      return gameMessages.saunaReturnedToNormal;
    }
    if (level === 1) {
      return gameMessages.saunaLukewarm;
    }
    if (level === 2) {
      return gameMessages.saunaHot;
    }
    if (level === 3) {
      return gameMessages.saunaVeryHot;
    }
    if (level === 4) {
      return gameMessages.deathBySauna;
    }
    throw new Error(`Invalid sauna level "${String(level)}".`);
  }
  function describeInventory(state2) {
    if (state2.inventory.length === 0) {
      return gameMessages.emptyInventory;
    }
    return `Inventory: ${state2.inventory
      .map((itemId) => {
        const item = getItem(itemId);
        return `${item.name} (${String(item.weight)} lb)`;
      })
      .join(", ")}`;
  }
  function resolveTarget(words) {
    return words.filter((word) => word !== "the" && word !== "to" && word !== "at").join(" ");
  }
  function normalizeCommand(input) {
    return input.trim().toLowerCase().replace(/\s+/g, " ");
  }
  function resolveDirection(command) {
    const direction = directionAliases[command];
    if (direction === void 0) {
      throw new Error(`Unknown direction alias "${command}".`);
    }
    return direction;
  }
  function getRoom(roomId) {
    const room = roomsById.get(roomId);
    if (room === void 0) {
      throw new Error(`Unknown room "${roomId}".`);
    }
    return room;
  }
  function isQuestionRoom(roomId) {
    return roomId === "question-room-one" || roomId === "question-room-two" || roomId === "question-room-three";
  }
  function getQuestion(questionId) {
    const question = questionDefinitions.find((candidate) => candidate.id === questionId);
    if (question === void 0) {
      throw new Error(`Unknown endgame question "${questionId}".`);
    }
    return question;
  }
  function questionDestination(roomId, direction) {
    const destinations = {
      "question-room-one": {
        north: "endgame-hallway-two",
        south: "endgame-hallway-one",
      },
      "question-room-two": {
        north: "endgame-hallway-three",
        south: "endgame-hallway-two",
      },
      "question-room-three": {
        north: "endgame-treasure-room",
        south: "endgame-hallway-three",
      },
    };
    if (!isQuestionRoom(roomId)) {
      throw new Error(`Room "${roomId}" is not a question room.`);
    }
    return destinations[roomId][direction];
  }
  function getItem(itemId) {
    const item = itemsById.get(itemId);
    if (item === void 0) {
      throw new Error(`Unknown item "${itemId}".`);
    }
    return item;
  }
  function primaryAlias(itemId) {
    const alias = getItem(itemId).aliases[0];
    if (alias === void 0) {
      throw new Error(`Item "${itemId}" has no aliases.`);
    }
    return alias;
  }
  function withRoomObjects(roomObjects, roomId, objects) {
    return {
      ...roomObjects,
      [roomId]: objects,
    };
  }
  function detachJarContents(state2, roomObjects, destinationRoom) {
    if (state2.jarContents.length === 0) {
      return { roomObjects, jarContents: state2.jarContents };
    }
    return {
      roomObjects: withRoomObjects(roomObjects, destinationRoom, [
        ...roomObjects[destinationRoom],
        ...state2.jarContents,
      ]),
      jarContents: [],
    };
  }
  function cloneRoomObjects(roomObjects) {
    return mapRoomRecord(roomObjects, (items) => [...items]);
  }
  function cloneDiggables(diggables) {
    return mapRoomRecord(diggables, (items) => (items === null ? null : [...items]));
  }
  function createEmptyRoomSnapshots() {
    return createRoomRecord(() => null);
  }
  function createRoomRecord(createValue) {
    const record = {};
    for (const room of roomDefinitions) {
      record[room.id] = createValue();
    }
    return record;
  }
  function mapRoomRecord(record, mapValue) {
    const mapped = {};
    for (const room of roomDefinitions) {
      mapped[room.id] = mapValue(record[room.id]);
    }
    return mapped;
  }
  function result(state2, messages2 = []) {
    return {
      state: state2,
      messages: messages2,
      effects: [],
    };
  }
  function recordCommandOutput(previousState, commandResult) {
    const clearsHistory = commandResult.effects.length > 0;
    const messageHistory = clearsHistory
      ? []
      : [...commandResult.state.messageHistory, ...commandResult.messages].slice(-recentMessageLimit);
    const discoveredClues = [...commandResult.state.discoveredClues];
    for (const clue of clueDefinitions) {
      if (discoveredClues.includes(clue.id)) {
        continue;
      }
      const discovered = clue.triggers.some((trigger) =>
        trigger.kind === "room"
          ? commandResult.state.currentRoom === trigger.roomId && isRoomIlluminated(commandResult.state)
          : trigger.kind === "message"
            ? commandResult.messages.includes(trigger.text)
            : clueRuleMatches(trigger.ruleId, commandResult.state),
      );
      if (discovered) {
        discoveredClues.push(clue.id);
      }
    }
    const highlights = [];
    if (commandResult.state.visitedRooms.length > previousState.visitedRooms.length) {
      highlights.push("first-visit");
    }
    if (
      commandResult.state.endgame === previousState.endgame &&
      displayedScore(commandResult.state) > displayedScore(previousState)
    ) {
      highlights.push("score-increase");
    }
    if (previousState.lifecycle !== "won" && commandResult.state.lifecycle === "won") {
      highlights.push("victory");
    }
    return {
      ...commandResult,
      state: {
        ...commandResult.state,
        messageHistory,
        discoveredClues,
      },
      highlights,
    };
  }
  function clueRuleMatches(ruleId, state2) {
    switch (ruleId) {
      case "combination-known":
        return state2.combinationKnown;
      case "logged-in":
        return state2.loggedIn;
      case "ftp-connected":
        return state2.ftpIdentity !== null;
      case "fork-dug":
        return state2.diggables.fork === null;
      case "horseshoe-dug":
        return state2.diggables["horseshoe-boulder-room"] === null;
      case "treasure-locations-visited": {
        const locations = ["treasure-room", "cave-entrance", "post-office", "north-end-tunnel"];
        return locations.every((roomId) => state2.visitedRooms.includes(roomId));
      }
      case "town-explored":
        return roomDefinitions
          .filter((room) => room.region === "Town" && room.id !== "post-office")
          .every((room) => state2.visitedRooms.includes(room.id));
      default:
        throw new Error(`Unknown clue rule "${String(ruleId)}".`);
    }
  }
  function formatClueText(text, state2) {
    return text
      .replace("{combination}", String(state2.combination))
      .replace("{ftpIdentity}", state2.ftpIdentity ?? "unknown");
  }
  function displayedScore(state2) {
    return state2.endgame ? endgameScore(state2) : regularScore(state2);
  }
  function scoredTreasureItems(state2) {
    if (!state2.endgame && state2.roomObjects["treasure-room"].includes("urine")) {
      return [];
    }
    const treasureRoom = state2.endgame ? "endgame-treasure-room" : "treasure-room";
    return state2.roomObjects[treasureRoom].flatMap((itemId) => {
      const item = getItem(itemId);
      return item.points > 0 ? [item] : [];
    });
  }
  function locationHintFor(state2) {
    if (state2.lifecycle !== "playing") {
      return gameMessages.locationHintEnded;
    }
    if (state2.pendingPrompt !== null) {
      return gameMessages.locationHintPrompt;
    }
    if (state2.mode !== "dungeon") {
      return gameMessages.locationHintMode;
    }
    return gameMessages.locationHint;
  }
  function promptProgress(state2) {
    const prompt = state2.pendingPrompt;
    if (prompt === null) {
      throw new Error("Cannot describe progress without a pending prompt.");
    }
    if (prompt.kind === "combination") {
      return `${String(prompt.entered.length)} of 3 digits entered`;
    }
    if (prompt.kind === "question") {
      const roomNumbers = {
        "question-room-one": 1,
        "question-room-two": 2,
        "question-room-three": 3,
      };
      return `Question ${String(roomNumbers[state2.currentRoom] ?? 1)} of 3`;
    }
    if (prompt.kind === "unix-login" || prompt.kind === "ftp-login") {
      return `Step ${prompt.field === "username" ? "1" : "2"} of 2`;
    }
    return "Password choice";
  }
  function getItemCategory(category) {
    const definition = itemCategoryDefinitions.find((candidate) => candidate.id === category);
    if (definition === void 0) {
      throw new Error(`Unknown item category "${category}".`);
    }
    return definition;
  }

  // src/action-panel.ts
  function selectActionPanelActions(view) {
    const representedActions = /* @__PURE__ */ new Set();
    for (const row of view.locationSegments) {
      for (const segment of row) {
        if (segment.kind === "movement") {
          representedActions.add(segment.action);
        } else if (segment.kind === "item") {
          for (const action of segment.actions) {
            representedActions.add(action);
          }
        }
      }
    }
    for (const entry of view.inventory) {
      for (const action of entry.actions) {
        representedActions.add(action);
      }
    }
    return view.actions.filter((action) => action.category !== "movement" && !representedActions.has(action));
  }

  // src/action-button.ts
  function resolveActionButton(target) {
    if (!isClickTargetLike(target)) {
      return null;
    }
    const candidate = target.closest("button");
    return isActionButtonLike(candidate) ? candidate : null;
  }
  function isActionDisabled(button) {
    return button.getAttribute("aria-disabled") === "true";
  }
  function isClickTargetLike(value) {
    return typeof value === "object" && value !== null && "closest" in value && typeof value.closest === "function";
  }
  function isActionButtonLike(value) {
    return (
      typeof value === "object" && value !== null && "dataset" in value && typeof value.getAttribute === "function"
    );
  }

  // src/focus.ts
  function selectFocusAction(actions2, activatedCommand) {
    const availableActions = actions2.filter((action) => action.disabledReason === null);
    return availableActions.find((action) => action.command === activatedCommand) ?? availableActions[0] ?? null;
  }

  // src/speech.ts
  var directionWords = {
    N: "north",
    S: "south",
    E: "east",
    W: "west",
    NE: "northeast",
    SE: "southeast",
    NW: "northwest",
    SW: "southwest",
  };
  function createCommandNarration(action, previousState, result2) {
    const output = narrateOutput(previousState, result2);
    const narration =
      output === action.spokenAction ? action.spokenAction : [action.spokenAction, output].filter(Boolean).join(" ");
    return expandSpokenDirections(narration);
  }
  function expandSpokenDirections(text) {
    return text.replace(/\b(?:NE|SE|NW|SW|N|S|E|W)(?:\/(?:NE|SE|NW|SW|N|S|E|W))*\b/g, (abbreviations) =>
      abbreviations
        .split("/")
        .map((direction) => directionWords[direction] ?? direction)
        .join(" "),
    );
  }
  var unixPermissionPrefix = /^[a-z-][rwxst-]{9}[@+.]?\s+/i;
  function formatMessageForSpeech(message) {
    const lines = message.split("\n");
    if (!lines.some((line) => unixPermissionPrefix.test(line))) {
      return message;
    }
    return lines
      .map((line) => line.replace(unixPermissionPrefix, "").trim())
      .filter((line) => line.length > 0)
      .join(", ");
  }
  function narrateOutput(previousState, result2) {
    const messages2 = result2.messages;
    if (messages2.length === 0) {
      return "";
    }
    const spokenMessages = messages2.map(formatMessageForSpeech);
    if (previousState.currentRoom !== result2.state.currentRoom) {
      const roomName = roomsById.get(result2.state.currentRoom)?.name;
      const firstMessage = messages2[0] ?? "";
      if (roomName !== void 0 && firstMessage === roomName) {
        const arrival = `You arrive at ${stripSentencePunctuation(firstMessage)}.`;
        return spokenMessages.length > 1 ? `${arrival} ${spokenMessages.slice(1).join(" ")}` : arrival;
      }
      return spokenMessages.join(" ");
    }
    return spokenMessages.join(" ");
  }
  function stripSentencePunctuation(value) {
    return value.replace(/[.!?]+$/, "");
  }

  // src/persistence.ts
  var gameKey = "dunnet.game.v1";
  var speechKey = "dunnet.speech.v1";
  var gameSavesKey = "dunnet.game-saves.v1";
  var saveVersion = 13;
  var gameSavesVersion = 1;
  var minimumSaveVersion = 1;
  var roomIds2 = new Set(roomDefinitions.map((room) => room.id));
  var itemIds2 = new Set(itemDefinitions.map((item) => item.id));
  var portableItemIds = new Set(itemDefinitions.filter((item) => item.portable).map((item) => item.id));
  var directions3 = /* @__PURE__ */ new Set([
    "north",
    "south",
    "east",
    "west",
    "northeast",
    "southeast",
    "northwest",
    "southwest",
    "up",
    "down",
    "in",
    "out",
  ]);
  var questionIds = new Set(questionDefinitions.map((question) => question.id));
  var clueIds2 = new Set(clueDefinitions.map((clue) => clue.id));
  function saveGameState(storage2, state2) {
    storage2.setItem(gameKey, JSON.stringify(createGameStateEnvelope(state2)));
  }
  function loadGameState(storage2) {
    const serialized = storage2.getItem(gameKey);
    if (serialized === null) {
      return null;
    }
    return parseGameStateEnvelope(parseJson(serialized, "saved game"), "saved game");
  }
  function saveGameSnapshot(storage2, state2, options = {}) {
    const id = options.id ?? `${String(Date.now())}-${Math.random().toString(36).slice(2, 8)}`;
    const savedAt = options.savedAt ?? /* @__PURE__ */ new Date().toISOString();
    expectSaveId(id, "saved game.id");
    expectSavedAt(savedAt, "saved game.savedAt");
    const saves = listGameSaves(storage2).filter((save2) => save2.id !== id);
    const save = {
      id,
      savedAt,
      label: formatGameSaveLabel(state2),
      state: state2,
    };
    storage2.setItem(
      gameSavesKey,
      JSON.stringify({
        version: gameSavesVersion,
        saves: [save, ...saves].map(({ id: saveId, savedAt: saveTime, state: savedState }) => ({
          id: saveId,
          savedAt: saveTime,
          game: createGameStateEnvelope(savedState),
        })),
      }),
    );
    return save;
  }
  function listGameSaves(storage2) {
    const serialized = storage2.getItem(gameSavesKey);
    if (serialized === null) {
      return [];
    }
    const envelope = expectRecord2(parseJson(serialized, "saved-game list"), "saved-game list");
    if (envelope["version"] !== gameSavesVersion) {
      throw new Error(`Unsupported saved-game list version "${String(envelope["version"])}".`);
    }
    const saves = expectArray2(envelope["saves"], "saved-game list.saves").map((value, index) => {
      const path = `saved-game list.saves[${String(index)}]`;
      const record = expectRecord2(value, path);
      const id = expectSaveId(record["id"], `${path}.id`);
      const savedAt = expectSavedAt(record["savedAt"], `${path}.savedAt`);
      const state2 = parseGameStateEnvelope(record["game"], `${path}.game`);
      return {
        id,
        savedAt,
        label: formatGameSaveLabel(state2),
        state: state2,
      };
    });
    if (new Set(saves.map((save) => save.id)).size !== saves.length) {
      throw new Error("saved-game list contains duplicate IDs.");
    }
    return saves.sort((left, right) => Date.parse(right.savedAt) - Date.parse(left.savedAt));
  }
  function loadGameSnapshot(storage2, id) {
    return listGameSaves(storage2).find((save) => save.id === id) ?? null;
  }
  function deleteGameSnapshot(storage2, id) {
    const saves = listGameSaves(storage2);
    if (!saves.some((save) => save.id === id)) {
      return false;
    }
    storage2.setItem(
      gameSavesKey,
      JSON.stringify({
        version: gameSavesVersion,
        saves: saves
          .filter((save) => save.id !== id)
          .map(({ id: saveId, savedAt, state: state2 }) => ({
            id: saveId,
            savedAt,
            game: createGameStateEnvelope(state2),
          })),
      }),
    );
    return true;
  }
  function formatGameSaveLabel(state2) {
    const room = roomDefinitions.find((candidate) => candidate.id === state2.currentRoom);
    if (room === void 0) {
      throw new Error(`Cannot name a save in unknown room "${state2.currentRoom}".`);
    }
    const points = state2.endgame
      ? state2.roomObjects["endgame-treasure-room"].reduce(
          (total, itemId) => total + (itemDefinitions.find((item) => item.id === itemId)?.points ?? 0),
          0,
        )
      : state2.score;
    const maximumScore = state2.endgame ? 110 : 90;
    return `Turn ${String(state2.turn).padStart(3, "0")} | Score ${String(points)}/${String(maximumScore)} | ${room.name}`;
  }
  function createGameStateEnvelope(state2) {
    return { version: saveVersion, state: state2 };
  }
  function parseGameStateEnvelope(value, path) {
    const envelope = expectRecord2(value, path);
    const version = envelope["version"];
    if (
      typeof version === "number" &&
      Number.isInteger(version) &&
      version >= minimumSaveVersion &&
      version < saveVersion
    ) {
      return migratePreviousGameState(envelope["state"], version, `${path}.state`);
    }
    if (version !== saveVersion) {
      throw new Error(`Unsupported saved-game version "${String(version)}".`);
    }
    return parseGameState(envelope["state"], `${path}.state`);
  }
  function saveSpeechPreference(storage2, enabled) {
    storage2.setItem(speechKey, enabled ? "on" : "off");
  }
  function loadSpeechPreference(storage2) {
    const preference = storage2.getItem(speechKey);
    if (preference === null || preference === "off") {
      return false;
    }
    if (preference === "on") {
      return true;
    }
    throw new Error("The saved read-aloud preference is invalid.");
  }
  function parseGameState(value, path) {
    const record = expectRecord2(value, path);
    const currentRoom = expectRoomId2(record["currentRoom"], `${path}.currentRoom`);
    const visitedRooms = expectArray2(record["visitedRooms"], `${path}.visitedRooms`).map((roomId, index) =>
      expectRoomId2(roomId, `${path}.visitedRooms[${String(index)}]`),
    );
    if (!visitedRooms.includes(currentRoom)) {
      throw new Error(`${path}.visitedRooms must include the current room.`);
    }
    if (new Set(visitedRooms).size !== visitedRooms.length) {
      throw new Error(`${path}.visitedRooms must not contain duplicates.`);
    }
    const state2 = {
      currentRoom,
      previousRoom: expectNullableRoomId(record["previousRoom"], `${path}.previousRoom`),
      lastMovement: expectNullableDirection(record["lastMovement"], `${path}.lastMovement`),
      visitedRooms,
      inventory: parseItemArray2(record["inventory"], `${path}.inventory`),
      roomObjects: parseRoomObjects(record["roomObjects"], `${path}.roomObjects`),
      diggables: parseDiggables2(record["diggables"], `${path}.diggables`),
      roomSnapshots: parseRoomSnapshots(record["roomSnapshots"], `${path}.roomSnapshots`),
      turn: expectNonNegativeInteger(record["turn"], `${path}.turn`),
      score: expectScore(record["score"], `${path}.score`),
      capacity: expectPositiveInteger(record["capacity"], `${path}.capacity`),
      buildingGateOpen: expectBoolean2(record["buildingGateOpen"], `${path}.buildingGateOpen`),
      mazeWeightOnButton: expectBoolean2(record["mazeWeightOnButton"], `${path}.mazeWeightOnButton`),
      computerRepaired: expectBoolean2(record["computerRepaired"], `${path}.computerRepaired`),
      saunaLevel: expectSaunaLevel(record["saunaLevel"], `${path}.saunaLevel`),
      keyLevel: expectNonNegativeInteger(record["keyLevel"], `${path}.keyLevel`),
      needsUrination: expectBoolean2(record["needsUrination"], `${path}.needsUrination`),
      combination: expectCombination(record["combination"], `${path}.combination`),
      pendingPrompt: expectPendingPrompt(record["pendingPrompt"], `${path}.pendingPrompt`),
      ethernetConnected: expectBoolean2(record["ethernetConnected"], `${path}.ethernetConnected`),
      mode: expectGameMode(record["mode"], `${path}.mode`),
      loggedIn: expectBoolean2(record["loggedIn"], `${path}.loggedIn`),
      unixDirectory: expectUnixDirectory(record["unixDirectory"], `${path}.unixDirectory`),
      uncompressed: expectBoolean2(record["uncompressed"], `${path}.uncompressed`),
      sentUnixCommands: expectArray2(record["sentUnixCommands"], `${path}.sentUnixCommands`).map((command, index) =>
        expectString2(command, `${path}.sentUnixCommands[${String(index)}]`),
      ),
      ftpTransferType: expectFtpTransferType(record["ftpTransferType"], `${path}.ftpTransferType`),
      ftpIdentity: record["ftpIdentity"] === null ? null : expectString2(record["ftpIdentity"], `${path}.ftpIdentity`),
      floppyInserted: expectBoolean2(record["floppyInserted"], `${path}.floppyInserted`),
      combinationKnown: expectBoolean2(record["combinationKnown"], `${path}.combinationKnown`),
      inBus: expectBoolean2(record["inBus"], `${path}.inBus`),
      mailRestricted: expectBoolean2(record["mailRestricted"], `${path}.mailRestricted`),
      holeOpen: expectBoolean2(record["holeOpen"], `${path}.holeOpen`),
      blackLight: expectBoolean2(record["blackLight"], `${path}.blackLight`),
      jarContents: parseItemArray2(record["jarContents"], `${path}.jarContents`),
      endgame: expectBoolean2(record["endgame"], `${path}.endgame`),
      questionOrder: expectArray2(record["questionOrder"], `${path}.questionOrder`).map((questionId, index) =>
        expectString2(questionId, `${path}.questionOrder[${String(index)}]`),
      ),
      currentQuestionId:
        record["currentQuestionId"] === null
          ? null
          : expectString2(record["currentQuestionId"], `${path}.currentQuestionId`),
      messageHistory: expectArray2(record["messageHistory"], `${path}.messageHistory`).map((message, index) =>
        expectString2(message, `${path}.messageHistory[${String(index)}]`),
      ),
      discoveredClues: expectArray2(record["discoveredClues"], `${path}.discoveredClues`).map((clueId, index) =>
        expectClueId(clueId, `${path}.discoveredClues[${String(index)}]`),
      ),
      lifecycle: expectLifecycle(record["lifecycle"], `${path}.lifecycle`),
    };
    validateGameState(state2, path);
    return state2;
  }
  function validateGameState(state2, path) {
    if (state2.visitedRooms[0] !== "dead-end") {
      throw new Error(`${path}.visitedRooms must begin with the starting room.`);
    }
    if (state2.visitedRooms.length - 1 > state2.turn) {
      throw new Error(`${path}.turn is too low for the discovered rooms.`);
    }
    if (
      (state2.previousRoom === null) !== (state2.lastMovement === null) ||
      state2.previousRoom === state2.currentRoom
    ) {
      throw new Error(`${path} has an inconsistent previous movement.`);
    }
    if (state2.previousRoom !== null && !state2.visitedRooms.includes(state2.previousRoom)) {
      throw new Error(`${path}.previousRoom must be a visited room.`);
    }
    if (state2.previousRoom !== null && state2.lastMovement !== null) {
      const previousRoom = roomDefinitions.find((room) => room.id === state2.previousRoom);
      const directExit = previousRoom?.exits[state2.lastMovement] === state2.currentRoom;
      const conditionalExit = previousRoom?.conditionalExits.includes(state2.lastMovement) === true;
      const scriptedTransitions = {
        "computer-room:receiving-room:in": "rlogin-gamma",
        "computer-room:treasure-room:in": "rlogin-endgame",
        "gamma-computing-center:computer-room:east": "break-cable",
        "fourth-vermont:vermont-station:down": "jar-explosion",
      };
      const isQuestionAnswer =
        isQuestionRoom2(state2.previousRoom) && (state2.lastMovement === "north" || state2.lastMovement === "south");
      const transitionKey = `${state2.previousRoom}:${state2.currentRoom}:${state2.lastMovement}`;
      if (!directExit && !conditionalExit && !isQuestionAnswer && scriptedTransitions[transitionKey] === void 0) {
        throw new Error(`${path} has an inconsistent previous movement.`);
      }
    }
    for (const [roomId, snapshot] of Object.entries(state2.roomSnapshots)) {
      if (snapshot !== null && !state2.visitedRooms.includes(roomId)) {
        throw new Error(`${path}.roomSnapshots must only contain visited rooms.`);
      }
    }
    for (const itemId of state2.inventory) {
      if (!portableItemIds.has(itemId)) {
        throw new Error(`${path}.inventory contains non-portable item "${itemId}".`);
      }
    }
    if (state2.jarContents.length > 0 && !state2.inventory.includes("jar")) {
      throw new Error(`${path}.jarContents requires a carried jar.`);
    }
    if (state2.mazeWeightOnButton && !state2.roomObjects["maze-button-room"].includes("weight")) {
      throw new Error(`${path}.mazeWeightOnButton requires the weight in the maze button room.`);
    }
    for (const items of Object.values(state2.diggables)) {
      for (const itemId of items ?? []) {
        if (!portableItemIds.has(itemId)) {
          throw new Error(`${path}.diggables contains non-portable item "${itemId}".`);
        }
      }
    }
    for (const [roomId, items] of Object.entries(state2.roomObjects)) {
      const room = roomDefinitions.find((definition) => definition.id === roomId);
      for (const itemId of items) {
        if (room?.scenery.includes(itemId)) {
          throw new Error(`${path}.roomObjects duplicates scenery "${itemId}" in "${roomId}".`);
        }
      }
    }
    if (state2.saunaLevel === 4 && state2.lifecycle !== "dead") {
      throw new Error(`${path}.lifecycle must be "dead" at sauna level 4.`);
    }
    if (state2.pendingPrompt?.kind === "combination" && state2.currentRoom !== "north-end-cave-passage") {
      throw new Error(`${path}.pendingPrompt is invalid in the current room.`);
    }
    if (
      (state2.pendingPrompt?.kind === "unix-login" || state2.pendingPrompt?.kind === "rlogin") &&
      state2.mode !== "unix"
    ) {
      throw new Error(`${path}.pendingPrompt is invalid in the current mode.`);
    }
    if (state2.pendingPrompt?.kind === "ftp-login" && state2.mode !== "ftp") {
      throw new Error(`${path}.pendingPrompt is invalid in the current mode.`);
    }
    if (state2.pendingPrompt?.kind === "question") {
      if (!questionIds.has(state2.pendingPrompt.questionId)) {
        throw new Error(`${path}.pendingPrompt references an unknown question.`);
      }
      if (state2.currentQuestionId !== state2.pendingPrompt.questionId) {
        throw new Error(`${path}.pendingPrompt does not match the current question.`);
      }
    }
    if (state2.currentQuestionId !== null) {
      if (!questionIds.has(state2.currentQuestionId)) {
        throw new Error(`${path}.currentQuestionId references an unknown question.`);
      }
      if (state2.pendingPrompt?.kind !== "question") {
        throw new Error(`${path}.currentQuestionId requires a pending question prompt.`);
      }
    }
    if (
      state2.questionOrder.some((questionId) => !questionIds.has(questionId)) ||
      new Set(state2.questionOrder).size !== state2.questionOrder.length
    ) {
      throw new Error(`${path}.questionOrder is invalid.`);
    }
    if (state2.messageHistory.length > recentMessageLimit) {
      throw new Error(`${path}.messageHistory must contain at most ${String(recentMessageLimit)} messages.`);
    }
    if (state2.messageHistory.some((message) => message.length === 0)) {
      throw new Error(`${path}.messageHistory must not contain empty messages.`);
    }
    if (new Set(state2.discoveredClues).size !== state2.discoveredClues.length) {
      throw new Error(`${path}.discoveredClues must not contain duplicates.`);
    }
    if (regularScore2(state2) !== state2.score) {
      throw new Error(`${path}.score does not match the treasure room.`);
    }
    const placements = [
      ...state2.inventory,
      ...state2.jarContents,
      ...Object.values(state2.roomObjects).flat(),
      ...Object.values(state2.diggables).flatMap((items) => items ?? []),
    ];
    const placementCounts = /* @__PURE__ */ new Map();
    for (const itemId of placements) {
      placementCounts.set(itemId, (placementCounts.get(itemId) ?? 0) + 1);
    }
    for (const [itemId, count] of placementCounts) {
      const maximumCopies = itemDefinitions.find((item) => item.id === itemId)?.maximumCopies;
      if (maximumCopies === void 0 || count > maximumCopies) {
        throw new Error(`${path} places item "${itemId}" too many times.`);
      }
    }
    const weights = new Map(itemDefinitions.map((item) => [item.id, item.weight]));
    const carriedWeight2 =
      state2.inventory.reduce((total, itemId) => {
        const weight = weights.get(itemId);
        if (weight === void 0) {
          throw new Error(`${path}.inventory references unknown item "${itemId}".`);
        }
        return total + weight;
      }, 0) + state2.jarContents.reduce((total, itemId) => total + (weights.get(itemId) ?? 0), 0);
    if (carriedWeight2 > state2.capacity) {
      throw new Error(`${path}.inventory exceeds its carrying capacity.`);
    }
  }
  function regularScore2(state2) {
    if (state2.roomObjects["treasure-room"].includes("urine")) {
      return 0;
    }
    const weights = new Map(itemDefinitions.map((item) => [item.id, item.points]));
    return state2.roomObjects["treasure-room"].reduce((total, itemId) => total + (weights.get(itemId) ?? 0), 0);
  }
  function parseRoomObjects(value, path) {
    const roomObjects = expectRecord2(value, path);
    return createRoomRecord2((roomId) => parseItemArray2(roomObjects[roomId], `${path}.${roomId}`));
  }
  function parseDiggables2(value, path) {
    const diggables = expectRecord2(value, path);
    return createRoomRecord2((roomId) => {
      const items = diggables[roomId];
      return items === null ? null : parseItemArray2(items, `${path}.${roomId}`);
    });
  }
  function parseRoomSnapshots(value, path) {
    const roomSnapshots = expectRecord2(value, path);
    return createRoomRecord2((roomId) => {
      const snapshot = roomSnapshots[roomId];
      if (snapshot === null) {
        return null;
      }
      const rows = expectArray2(snapshot, `${path}.${roomId}`);
      if (rows.length === 0) {
        throw new Error(`${path}.${roomId} must contain at least one row.`);
      }
      return rows.map((row, index) => expectString2(row, `${path}.${roomId}[${String(index)}]`));
    });
  }
  function emptyRoomSnapshots() {
    return createRoomRecord2(() => null);
  }
  function migratePreviousGameState(value, version, path) {
    const previousState = expectRecord2(value, path);
    const roomObjects = expectRecord2(previousState["roomObjects"], `${path}.roomObjects`);
    const diggables = expectRecord2(previousState["diggables"], `${path}.diggables`);
    const roomSnapshots =
      version === 1
        ? emptyRoomSnapshots()
        : {
            ...emptyRoomSnapshots(),
            ...expectRecord2(previousState["roomSnapshots"], `${path}.roomSnapshots`),
          };
    return parseGameState(
      {
        ...previousState,
        roomObjects: { ...initialGameState.roomObjects, ...roomObjects },
        diggables: { ...initialGameState.diggables, ...diggables },
        roomSnapshots,
        mazeWeightOnButton: previousStateValue(
          previousState,
          "mazeWeightOnButton",
          initialGameState.mazeWeightOnButton,
        ),
        computerRepaired: previousStateValue(previousState, "computerRepaired", initialGameState.computerRepaired),
        saunaLevel: previousStateValue(previousState, "saunaLevel", initialGameState.saunaLevel),
        keyLevel: previousStateValue(previousState, "keyLevel", initialGameState.keyLevel),
        needsUrination: previousStateValue(previousState, "needsUrination", initialGameState.needsUrination),
        combination: previousStateValue(previousState, "combination", initialGameState.combination),
        pendingPrompt: null,
        ethernetConnected: previousStateValue(previousState, "ethernetConnected", initialGameState.ethernetConnected),
        mode: previousStateValue(previousState, "mode", initialGameState.mode),
        loggedIn: previousStateValue(previousState, "loggedIn", initialGameState.loggedIn),
        unixDirectory: previousStateValue(previousState, "unixDirectory", initialGameState.unixDirectory),
        uncompressed: previousStateValue(previousState, "uncompressed", initialGameState.uncompressed),
        sentUnixCommands: previousStateValue(previousState, "sentUnixCommands", initialGameState.sentUnixCommands),
        ftpTransferType: previousStateValue(previousState, "ftpTransferType", initialGameState.ftpTransferType),
        ftpIdentity: previousStateValue(previousState, "ftpIdentity", initialGameState.ftpIdentity),
        floppyInserted: previousStateValue(previousState, "floppyInserted", initialGameState.floppyInserted),
        combinationKnown: previousStateValue(previousState, "combinationKnown", initialGameState.combinationKnown),
        inBus: previousStateValue(previousState, "inBus", initialGameState.inBus),
        mailRestricted: previousStateValue(previousState, "mailRestricted", initialGameState.mailRestricted),
        holeOpen: previousStateValue(previousState, "holeOpen", initialGameState.holeOpen),
        blackLight: previousStateValue(previousState, "blackLight", initialGameState.blackLight),
        jarContents: previousStateValue(previousState, "jarContents", initialGameState.jarContents),
        endgame: previousStateValue(previousState, "endgame", initialGameState.endgame),
        questionOrder: previousStateValue(previousState, "questionOrder", initialGameState.questionOrder),
        currentQuestionId: previousStateValue(previousState, "currentQuestionId", initialGameState.currentQuestionId),
        messageHistory: previousStateValue(previousState, "messageHistory", []),
        discoveredClues: previousStateValue(previousState, "discoveredClues", []),
      },
      path,
    );
  }
  function previousStateValue(state2, key, defaultValue) {
    return Object.hasOwn(state2, key) ? state2[key] : defaultValue;
  }
  function createRoomRecord2(parseRoom2) {
    const record = {};
    for (const room of roomDefinitions) {
      record[room.id] = parseRoom2(room.id);
    }
    return record;
  }
  function parseItemArray2(value, path) {
    return expectArray2(value, path).map((itemId, index) => expectItemId2(itemId, `${path}[${String(index)}]`));
  }
  function parseJson(serialized, label) {
    try {
      return JSON.parse(serialized);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new Error(`The ${label} is not valid JSON: ${detail}`);
    }
  }
  function expectRecord2(value, path) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw new Error(`${path} must be an object.`);
    }
    return value;
  }
  function expectArray2(value, path) {
    if (!Array.isArray(value)) {
      throw new Error(`${path} must be an array.`);
    }
    return value;
  }
  function expectString2(value, path) {
    if (typeof value !== "string") {
      throw new Error(`${path} must be a string.`);
    }
    return value;
  }
  function expectSaveId(value, path) {
    const id = expectString2(value, path);
    if (id.length === 0 || id.length > 120) {
      throw new Error(`${path} must contain between 1 and 120 characters.`);
    }
    return id;
  }
  function expectSavedAt(value, path) {
    const savedAt = expectString2(value, path);
    const timestamp = Date.parse(savedAt);
    if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString() !== savedAt) {
      throw new Error(`${path} must be a valid ISO timestamp.`);
    }
    return savedAt;
  }
  function expectRoomId2(value, path) {
    if (typeof value !== "string" || !roomIds2.has(value)) {
      throw new Error(`${path} references an unknown room.`);
    }
    return value;
  }
  function expectNullableRoomId(value, path) {
    return value === null ? null : expectRoomId2(value, path);
  }
  function expectItemId2(value, path) {
    if (typeof value !== "string" || !itemIds2.has(value)) {
      throw new Error(`${path} references an unknown item.`);
    }
    return value;
  }
  function expectClueId(value, path) {
    if (typeof value !== "string" || !clueIds2.has(value)) {
      throw new Error(`${path} references an unknown clue.`);
    }
    return value;
  }
  function expectNullableDirection(value, path) {
    if (value === null) {
      return null;
    }
    if (typeof value !== "string" || !directions3.has(value)) {
      throw new Error(`${path} references an unknown direction.`);
    }
    return value;
  }
  function expectNonNegativeInteger(value, path) {
    if (!Number.isInteger(value) || value < 0) {
      throw new Error(`${path} must be a non-negative integer.`);
    }
    return value;
  }
  function expectPositiveInteger(value, path) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error(`${path} must be a positive integer.`);
    }
    return value;
  }
  function expectScore(value, path) {
    const score = expectNonNegativeInteger(value, path);
    if (score > 90) {
      throw new Error(`${path} must not exceed 90.`);
    }
    return score;
  }
  function expectSaunaLevel(value, path) {
    const level = expectNonNegativeInteger(value, path);
    if (level > 4) {
      throw new Error(`${path} must not exceed 4.`);
    }
    return level;
  }
  function expectCombination(value, path) {
    const combination = expectNonNegativeInteger(value, path);
    if (combination < 100 || combination > 999) {
      throw new Error(`${path} must be between 100 and 999.`);
    }
    return combination;
  }
  function expectPendingPrompt(value, path) {
    if (value === null) {
      return null;
    }
    const prompt = expectRecord2(value, path);
    if (prompt["kind"] === "combination") {
      const entered = expectString2(prompt["entered"], `${path}.entered`);
      if (entered.length > 3 || !/^\d*$/.test(entered)) {
        throw new Error(`${path}.entered must contain at most three digits.`);
      }
      return { kind: "combination", entered };
    }
    if (prompt["kind"] === "rlogin") {
      return { kind: "rlogin" };
    }
    if (prompt["kind"] === "question") {
      return {
        kind: "question",
        questionId: expectString2(prompt["questionId"], `${path}.questionId`),
      };
    }
    if (prompt["kind"] === "unix-login" || prompt["kind"] === "ftp-login") {
      const field = prompt["field"];
      if (field !== "username" && field !== "password") {
        throw new Error(`${path}.field must be "username" or "password".`);
      }
      const username = prompt["username"] === null ? null : expectString2(prompt["username"], `${path}.username`);
      return { kind: prompt["kind"], field, username };
    }
    throw new Error(`${path}.kind is invalid.`);
  }
  function expectGameMode(value, path) {
    if (value !== "dungeon" && value !== "unix" && value !== "ftp" && value !== "dos") {
      throw new Error(`${path} is invalid.`);
    }
    return value;
  }
  function expectUnixDirectory(value, path) {
    const directory = expectRecord2(value, path);
    if (
      directory["kind"] === "root" ||
      directory["kind"] === "usr" ||
      directory["kind"] === "home" ||
      directory["kind"] === "rooms"
    ) {
      return { kind: directory["kind"] };
    }
    if (directory["kind"] === "room") {
      return { kind: "room", roomId: expectRoomId2(directory["roomId"], `${path}.roomId`) };
    }
    throw new Error(`${path}.kind is invalid.`);
  }
  function expectFtpTransferType(value, path) {
    if (value !== "ascii" && value !== "binary") {
      throw new Error(`${path} must be "ascii" or "binary".`);
    }
    return value;
  }
  function expectBoolean2(value, path) {
    if (typeof value !== "boolean") {
      throw new Error(`${path} must be a boolean.`);
    }
    return value;
  }
  function expectLifecycle(value, path) {
    if (value !== "playing" && value !== "dead" && value !== "won") {
      throw new Error(`${path} must be "playing", "dead", or "won".`);
    }
    return value;
  }
  function isQuestionRoom2(roomId) {
    return roomId === "question-room-one" || roomId === "question-room-two" || roomId === "question-room-three";
  }

  // src/main.ts
  var statusRoom = requireElement("#status-room");
  var statusMode = requireElement("#status-mode");
  var statusTurn = requireElement("#status-turn");
  var statusScore = requireElement("#status-score");
  var statusProgressElement = requireElement("#status-progress");
  var statusTreasures = requireElement("#status-treasures");
  var gameTerminal = requireElement("#game-terminal");
  var map = requireElement("#map");
  var mapRows = requireElement("#map-rows");
  var locationMap = requireElement("#location-map");
  var locationRows = requireElement("#location-rows");
  var latestResult = requireElement("#latest-result");
  var locationName = requireElement("#location-name");
  var mapRegion = requireElement("#map-region");
  var mapDescription = requireElement("#map-description");
  var roomDescription = requireElement("#room-description");
  var locationHint = requireElement("#location-hint");
  var blockedExits = requireElement("#blocked-exits");
  var inventory = requireElement("#inventory");
  var capacity = requireElement("#capacity");
  var capacityProgressElement = requireElement("#capacity-progress");
  var actions = requireElement("#actions");
  var messages = requireElement("#messages");
  var cluePanel = requireElement("#clue-panel");
  var journal = requireElement("#clue-journal");
  var messageAnnouncement = requireElement("#message-announcement");
  var victorySummary = requireElement("#victory-summary");
  var saveButtonElement = requireElement("#save-button");
  var loadButtonElement = requireElement("#load-button");
  var loadControlElement = requireElement("#load-control");
  var loadMenuElement = requireElement("#load-menu");
  var speechToggleElement = document.querySelector("#speech-toggle");
  var restartLink = document.querySelector("#restart-link");
  if (
    !(speechToggleElement instanceof HTMLInputElement) ||
    !(restartLink instanceof HTMLAnchorElement) ||
    !(saveButtonElement instanceof HTMLButtonElement) ||
    !(loadButtonElement instanceof HTMLButtonElement)
  ) {
    throw new Error("The Dunnet interface could not be initialized.");
  }
  if (!(statusProgressElement instanceof HTMLProgressElement)) {
    throw new Error("The Dunnet score progress could not be initialized.");
  }
  if (!(capacityProgressElement instanceof HTMLProgressElement)) {
    throw new Error("The Dunnet capacity progress could not be initialized.");
  }
  var statusProgress = statusProgressElement;
  var capacityProgress = capacityProgressElement;
  var speechToggle = speechToggleElement;
  var saveButton = saveButtonElement;
  var loadButton = loadButtonElement;
  var loadControl = loadControlElement;
  var loadMenu = loadMenuElement;
  var storage = null;
  var state = createFreshGameState();
  var initialMessages = [gameMessages.onboarding];
  var speechEnabled = false;
  var openItemMenu = null;
  var openLocationTooltip = null;
  try {
    storage = window.localStorage;
  } catch (error) {
    initialMessages.push(`Local storage is unavailable. ${errorMessage(error)}`);
  }
  if (storage !== null) {
    try {
      const savedState = loadGameState(storage);
      if (savedState !== null) {
        state = savedState;
        initialMessages = [`Your previous game has been restored at ${createGameView(state).currentRoom.name}.`];
      }
    } catch (error) {
      initialMessages.push(`Local progress could not be restored. ${errorMessage(error)}`);
    }
    try {
      speechEnabled = loadSpeechPreference(storage);
    } catch (error) {
      initialMessages.push(`The read-aloud preference could not be restored. ${errorMessage(error)}`);
    }
  }
  speechToggle.checked = speechEnabled;
  render(createGameView(state, initialMessages));
  updateSaveControls();
  var speechAvailable = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  if (!speechAvailable) {
    speechToggle.disabled = true;
    speechToggle.parentElement?.setAttribute("title", "Text-to-speech is unavailable.");
  }
  if (speechAvailable && speechEnabled) {
    speak(createGameView(state).currentRoom.description);
  }
  speechToggle.addEventListener("change", () => {
    if (!speechToggle.checked) {
      window.speechSynthesis.cancel();
      persistSpeechPreference();
      return;
    }
    persistSpeechPreference();
    speak(createGameView(state).currentRoom.description);
  });
  restartLink.addEventListener("click", (event) => {
    event.preventDefault();
    if (
      !window.confirm(
        "Restart Dunnet from the Dead End? Your current progress will be lost, but the read-aloud preference will be kept.",
      )
    ) {
      return;
    }
    state = createFreshGameState();
    const restartMessages = [
      "The adventure has restarted. You begin again at the Dead End.",
      createGameView(state).currentRoom.description,
    ];
    const saveError = persistGameState();
    if (saveError !== null) {
      restartMessages.push(saveError);
    }
    render(createGameView(state, restartMessages));
    speak(restartMessages.join(" "));
    actions.querySelector("button:not([aria-disabled='true'])")?.focus();
  });
  saveButton.addEventListener("click", () => {
    if (storage === null) {
      renderMessage("Local storage is unavailable, so this game cannot be saved.");
      return;
    }
    try {
      const save = saveGameSnapshot(storage, state);
      renderMessage(`Saved: ${save.label}.`);
    } catch (error) {
      renderMessage(`The game could not be saved. ${errorMessage(error)}`);
    }
  });
  loadButton.addEventListener("click", () => {
    if (loadMenu.hidden) {
      openLoadMenu();
    } else {
      closeLoadMenu();
    }
  });
  loadMenu.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }
    const button = target.closest("button[data-save-id]");
    const saveId = button?.dataset["saveId"];
    if (button === null || saveId === void 0 || storage === null) {
      return;
    }
    event.stopPropagation();
    if (button.dataset["saveAction"] === "delete") {
      deleteSave(saveId);
    } else if (button.dataset["saveAction"] === "load") {
      loadSave(saveId);
    }
  });
  actions.addEventListener("click", (event) => {
    const button = resolveActionButton(event.target);
    if (button === null || isActionDisabled(button)) {
      return;
    }
    dispatchFromButton(button, event.detail > 0);
  });
  locationRows.addEventListener("click", (event) => {
    const button = resolveActionButton(event.target);
    if (button === null || button.dataset["itemId"] !== void 0 || isActionDisabled(button)) {
      return;
    }
    dispatchFromButton(button, event.detail > 0);
  });
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (
      openItemMenu !== null &&
      target instanceof Node &&
      !openItemMenu.menu.contains(target) &&
      !openItemMenu.anchor.contains(target)
    ) {
      closeItemMenu();
    }
    if (!loadMenu.hidden && target instanceof Node && !loadControl.contains(target)) {
      closeLoadMenu();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (!loadMenu.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLoadMenu();
        loadButton.focus();
        return;
      }
      const menuItems2 = Array.from(loadMenu.querySelectorAll("button[data-save-id]"));
      if (menuItems2.length > 0 && ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        const activeIndex2 =
          document.activeElement instanceof HTMLButtonElement ? menuItems2.indexOf(document.activeElement) : -1;
        if (event.key === "Home") {
          menuItems2[0]?.focus();
        } else if (event.key === "End") {
          menuItems2[menuItems2.length - 1]?.focus();
        } else if (event.key === "ArrowDown") {
          menuItems2[(activeIndex2 + 1) % menuItems2.length]?.focus();
        } else {
          menuItems2[(activeIndex2 - 1 + menuItems2.length) % menuItems2.length]?.focus();
        }
        return;
      }
    }
    if (openItemMenu === null) {
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      const anchor = openItemMenu.anchor;
      closeItemMenu();
      anchor.focus();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") {
      return;
    }
    const menuItems = Array.from(openItemMenu.menu.querySelectorAll("button[data-command]"));
    if (menuItems.length === 0) {
      return;
    }
    event.preventDefault();
    const activeIndex =
      document.activeElement instanceof HTMLButtonElement ? menuItems.indexOf(document.activeElement) : -1;
    if (event.key === "Home") {
      menuItems[0]?.focus();
    } else if (event.key === "End") {
      menuItems[menuItems.length - 1]?.focus();
    } else if (event.key === "ArrowDown") {
      menuItems[(activeIndex + 1) % menuItems.length]?.focus();
    } else {
      menuItems[(activeIndex - 1 + menuItems.length) % menuItems.length]?.focus();
    }
  });
  window.addEventListener("resize", () => {
    closeItemMenu();
    closeLocationTooltip();
    closeLoadMenu();
  });
  document.addEventListener(
    "scroll",
    (event) => {
      closeLocationTooltip();
      if (openItemMenu !== null && event.target instanceof Node && openItemMenu.menu.contains(event.target)) {
        return;
      }
      closeItemMenu();
      closeLoadMenu();
    },
    true,
  );
  function dispatch(command, spokenAction, pointerActivated = false) {
    const previousState = state;
    const action = createGameView(state).actions.find((viewAction) => viewAction.command === command);
    const result2 = dispatchCommand(state, command, () => Math.random());
    state = result2.state;
    const saveError = persistGameState();
    const completedResult =
      saveError === null
        ? result2
        : {
            ...result2,
            state: {
              ...result2.state,
              messageHistory: [...result2.state.messageHistory, saveError].slice(-recentMessageLimit),
            },
            messages: [...result2.messages, saveError],
          };
    const view = createGameView(completedResult);
    render(view);
    speak(
      createCommandNarration(
        action ?? {
          label: command,
          command,
          spokenAction,
          category: "utility",
          targetScope: "utility",
          targetId: null,
          disabledReason: null,
        },
        previousState,
        completedResult,
      ),
    );
    const focusAction = selectFocusAction(view.actions, command);
    const enabledButtons = [
      ...Array.from(locationRows.querySelectorAll("button[data-command]:not([aria-disabled='true'])")),
      ...Array.from(actions.querySelectorAll("button[data-command]:not([aria-disabled='true'])")),
    ];
    const matchingButton = enabledButtons.find((button) => button.dataset["command"] === focusAction?.command);
    if (matchingButton !== void 0) {
      focusAfterAction(matchingButton, pointerActivated);
      return;
    }
    const targetId = focusAction?.targetId;
    const itemButton =
      targetId === null || targetId === void 0
        ? void 0
        : [
            ...Array.from(locationRows.querySelectorAll("button[data-item-id]")),
            ...Array.from(inventory.querySelectorAll("button[data-item-id]")),
          ].find((button) => button.dataset["itemId"] === targetId);
    focusAfterAction(itemButton ?? enabledButtons[0], pointerActivated);
  }
  function focusAfterAction(element, pointerActivated) {
    element?.focus();
    if (pointerActivated) {
      closeLocationTooltip();
    }
  }
  function render(view) {
    statusRoom.textContent = view.status.won
      ? `${view.currentRoom.name} (winner)`
      : view.status.dead
        ? `${view.currentRoom.name} (dead)`
        : view.currentRoom.name;
    statusMode.textContent = view.status.mode;
    statusTurn.textContent = String(view.status.turn).padStart(3, "0");
    statusScore.textContent = `${String(view.status.score)} / ${String(view.status.maximumScore)}`;
    statusProgress.max = view.status.maximumScore;
    statusProgress.value = view.status.score;
    statusProgress.setAttribute(
      "aria-label",
      `Score progress: ${String(view.status.score)} of ${String(view.status.maximumScore)} points`,
    );
    statusTreasures.textContent = `${String(view.status.treasuresScored)} / ${String(view.status.maximumTreasures)} treasures`;
    gameTerminal.dataset["atmosphere"] = view.atmosphere;
    mapRegion.textContent = view.activeRegion;
    renderMinimap(view);
    locationName.textContent = view.currentRoom.name;
    renderLocation(view);
    renderLatestResult(view);
    locationMap.setAttribute(
      "aria-label",
      `Current location: ${view.currentRoom.name}. ${view.currentRoom.description}`,
    );
    map.setAttribute(
      "aria-label",
      `Discovered-location minimap. Current location: ${view.currentRoom.name}. Hover or focus a location marker to preview the layout from when you left it.`,
    );
    mapDescription.textContent = [
      `Current location: ${view.currentRoom.name}.`,
      `Region: ${view.activeRegion}.`,
      view.currentRoom.description,
    ].join(" ");
    roomDescription.textContent = view.currentRoom.description;
    locationHint.textContent = view.locationHint;
    locationHint.hidden = view.status.turn > 0 && view.locationHint === gameMessages.locationHint;
    renderBlockedExits(view);
    renderInventory(view);
    renderActions(view);
    renderVictory(view);
    renderJournal(view);
    renderMessages(view);
  }
  function renderBlockedExits(view) {
    const entries = view.blockedExits.map((exit) => {
      const item = document.createElement("li");
      const label = document.createElement("strong");
      label.textContent = exit.label;
      item.append(label, document.createTextNode(`: ${exit.reason}`));
      return item;
    });
    blockedExits.replaceChildren(...entries);
    blockedExits.toggleAttribute("hidden", entries.length === 0);
  }
  function renderMinimap(view) {
    closeLocationTooltip();
    const markers = new Map(view.mapMarkers.map((marker) => [markerKey(marker.row, marker.column), marker]));
    const rows = view.mapRows.map((row, rowIndex) => {
      const line = document.createElement("span");
      line.className = "minimap-line";
      let plainText = "";
      const flushPlainText = () => {
        if (plainText.length > 0) {
          line.append(document.createTextNode(plainText));
          plainText = "";
        }
      };
      for (let column = 0; column < row.length; column += 1) {
        const marker = markers.get(markerKey(rowIndex, column));
        if (marker === void 0) {
          plainText += row.charAt(column);
          continue;
        }
        flushPlainText();
        line.append(createMinimapMarker(marker));
      }
      flushPlainText();
      return line;
    });
    mapRows.replaceChildren(...rows);
    centerMinimapOnCurrentLocation();
  }
  function centerMinimapOnCurrentLocation() {
    const marker = mapRows.querySelector("[data-current='true']");
    if (marker === null) {
      return;
    }
    const mapBounds = map.getBoundingClientRect();
    const markerBounds = marker.getBoundingClientRect();
    map.scrollLeft += markerBounds.left - mapBounds.left - (map.clientWidth - markerBounds.width) / 2;
    map.scrollTop += markerBounds.top - mapBounds.top - (map.clientHeight - markerBounds.height) / 2;
  }
  function createMinimapMarker(marker) {
    const element = document.createElement("span");
    element.className = "minimap-marker";
    element.dataset["roomId"] = marker.roomId;
    element.dataset["current"] = String(marker.current);
    element.tabIndex = 0;
    element.setAttribute("role", "img");
    element.setAttribute(
      "aria-label",
      marker.current
        ? `${marker.name}, current location. Hover or focus to preview this location.`
        : `${marker.name}, visited location. Hover or focus to preview the layout from when you left it.`,
    );
    element.textContent = marker.glyph;
    attachLocationPreview(element, marker);
    return element;
  }
  function markerKey(row, column) {
    return `${String(row)}:${String(column)}`;
  }
  function attachLocationPreview(anchor, preview) {
    anchor.addEventListener("mouseenter", () => {
      showLocationTooltip(anchor, preview);
    });
    anchor.addEventListener("mouseleave", () => {
      if (document.activeElement !== anchor) {
        closeLocationTooltip(anchor);
      }
    });
    anchor.addEventListener("focus", () => {
      showLocationTooltip(anchor, preview);
    });
    anchor.addEventListener("blur", () => {
      closeLocationTooltip(anchor);
    });
  }
  function showLocationTooltip(anchor, preview) {
    if (openLocationTooltip?.anchor === anchor) {
      return;
    }
    closeLocationTooltip();
    const tooltip = document.createElement("div");
    tooltip.className = preview.explored ? "location-tooltip" : "location-tooltip location-tooltip-fog";
    tooltip.id = "location-tooltip";
    tooltip.setAttribute("role", "tooltip");
    const art = document.createElement("pre");
    art.textContent = preview.tooltip;
    tooltip.append(art);
    document.body.append(tooltip);
    anchor.setAttribute("aria-describedby", tooltip.id);
    openLocationTooltip = { anchor, tooltip };
    positionLocationTooltip();
  }
  function positionLocationTooltip() {
    if (openLocationTooltip === null) {
      return;
    }
    const margin = 8;
    const anchorRect = openLocationTooltip.anchor.getBoundingClientRect();
    const tooltipRect = openLocationTooltip.tooltip.getBoundingClientRect();
    const left = Math.max(margin, Math.min(anchorRect.left, window.innerWidth - tooltipRect.width - margin));
    let top = anchorRect.bottom + 6;
    if (top + tooltipRect.height > window.innerHeight - margin) {
      top = Math.max(margin, anchorRect.top - tooltipRect.height - 6);
    }
    openLocationTooltip.tooltip.style.left = `${String(left)}px`;
    openLocationTooltip.tooltip.style.top = `${String(top)}px`;
  }
  function closeLocationTooltip(anchor) {
    if (openLocationTooltip === null || (anchor !== void 0 && openLocationTooltip.anchor !== anchor)) {
      return;
    }
    openLocationTooltip.anchor.removeAttribute("aria-describedby");
    openLocationTooltip.tooltip.remove();
    openLocationTooltip = null;
  }
  function renderInventory(view) {
    capacity.textContent = `Capacity: ${String(view.status.carriedWeight)} / ${String(view.status.capacity)} lb`;
    capacityProgress.max = view.status.capacity;
    capacityProgress.value = view.status.carriedWeight;
    capacityProgress.setAttribute(
      "aria-label",
      `Inventory capacity: ${String(view.status.carriedWeight)} of ${String(view.status.capacity)} pounds`,
    );
    if (view.inventory.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-inventory";
      empty.textContent = "Empty";
      inventory.replaceChildren(empty);
      return;
    }
    const entries = view.inventory.map((item) => {
      const entry = document.createElement("li");
      entry.className = `inventory-entry item-category-${item.category}`;
      const name = document.createElement("span");
      name.className = "inventory-item-name";
      const weight = document.createElement("small");
      const contents = document.createElement("span");
      name.textContent = `${item.glyph} ${item.name}`;
      weight.textContent = `[${String(item.weight)} lb]`;
      contents.className = "inventory-contents";
      if (item.contents.length > 0) {
        const contentsLabel = document.createElement("strong");
        contentsLabel.textContent = "Contains";
        contents.append(
          contentsLabel,
          ...item.contents.map((content) => {
            const contentEntry = document.createElement("small");
            contentEntry.textContent = `${content.glyph} ${content.name}`;
            return contentEntry;
          }),
        );
      }
      if (item.actions.length === 0) {
        const staticEntry = document.createElement("span");
        staticEntry.className = `inventory-item-static item-category-${item.category}`;
        staticEntry.append(name, weight);
        if (item.contents.length > 0) {
          staticEntry.append(contents);
        }
        entry.append(staticEntry);
        return entry;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = `inventory-item-button item-category-${item.category}`;
      button.dataset["itemId"] = item.id;
      button.setAttribute("aria-haspopup", "menu");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute(
        "aria-label",
        `${item.name}, ${item.categoryLabel}, ${String(item.weight)} lb. Choose an action.`,
      );
      button.append(name, weight);
      if (item.contents.length > 0) {
        button.append(contents);
      }
      button.addEventListener("click", () => {
        openItemMenuFor(button, item);
      });
      entry.append(button);
      return entry;
    });
    inventory.replaceChildren(...entries);
  }
  function renderActions(view) {
    const panelActions = selectActionPanelActions(view);
    if (view.prompt !== null) {
      actions.replaceChildren(createPromptCard(view.prompt, panelActions));
      return;
    }
    const categories = ["movement", "object", "utility"];
    const categoryLabels = {
      prompt: "Prompt choices",
      movement: "Movement",
      object: "Items",
      utility: "Utilities",
    };
    const groups = categories.flatMap((category) => {
      const categoryActions = panelActions.filter((action) => action.category === category);
      if (categoryActions.length === 0) {
        return [];
      }
      const group = document.createElement("div");
      group.className = "action-group";
      const heading = document.createElement("h3");
      heading.textContent = categoryLabels[category];
      const buttons = document.createElement("div");
      buttons.className = "action-buttons";
      for (const action of categoryActions) {
        const button = document.createElement("button");
        setupActionButton(button, action, action.label);
        const label = document.createElement("span");
        label.textContent = action.label;
        button.append(label);
        if (action.disabledReason !== null) {
          const reason = document.createElement("small");
          reason.className = "action-reason";
          reason.textContent = action.disabledReason;
          button.append(reason);
        }
        buttons.append(button);
      }
      group.append(heading, buttons);
      return [group];
    });
    actions.replaceChildren(...groups);
  }
  function createPromptCard(prompt, promptActions) {
    const card = document.createElement("section");
    card.className = `prompt-card prompt-${prompt.kind}`;
    const title = document.createElement("h3");
    title.textContent = prompt.title;
    const progress = document.createElement("p");
    progress.className = "prompt-progress";
    progress.setAttribute("role", "status");
    progress.textContent = prompt.progress;
    const description = document.createElement("p");
    description.className = "prompt-description";
    description.textContent = prompt.description;
    card.append(title, progress, description);
    if (prompt.kind === "combination") {
      card.append(
        createCombinationEntry(prompt),
        createCombinationKeypad(promptActions),
        createPromptChoice(promptActions, "submit combination", "Unlock door"),
      );
      return card;
    }
    const choices = document.createElement("div");
    choices.className = "prompt-choices";
    for (const action of promptActions) {
      const button = document.createElement("button");
      setupPromptChoiceButton(button, action);
      choices.append(button);
    }
    card.append(choices);
    return card;
  }
  function createCombinationEntry(prompt) {
    const entry = document.createElement("div");
    entry.className = "combination-entry";
    entry.dataset["ready"] = String(prompt.entered.length === 3);
    entry.setAttribute("aria-label", `${prompt.progress}: ${prompt.entered || "no digits"}`);
    for (let index = 0; index < 3; index += 1) {
      const digit = document.createElement("span");
      digit.className = index < prompt.entered.length ? "filled" : "";
      digit.textContent = prompt.entered[index] ?? "_";
      digit.setAttribute("aria-hidden", "true");
      entry.append(digit);
    }
    return entry;
  }
  function createCombinationKeypad(promptActions) {
    const keypad = document.createElement("div");
    keypad.className = "combination-keypad";
    const keys = [
      ...Array.from({ length: 9 }, (_, index) => ({
        command: `digit ${String(index + 1)}`,
        label: String(index + 1),
      })),
      { command: "clear combination", label: "Clear" },
      { command: "digit 0", label: "0" },
      { command: "cancel combination", label: "Cancel" },
    ];
    for (const key of keys) {
      keypad.append(createPromptChoice(promptActions, key.command, key.label));
    }
    return keypad;
  }
  function createPromptChoice(promptActions, command, label) {
    const action = promptActions.find((candidate) => candidate.command === command);
    if (action === void 0) {
      throw new Error(`Missing prompt action "${command}".`);
    }
    const button = document.createElement("button");
    setupPromptChoiceButton(button, action);
    button.querySelector("span")?.replaceChildren(document.createTextNode(label));
    return button;
  }
  function setupPromptChoiceButton(button, action) {
    setupActionButton(button, action, action.label);
    const label = document.createElement("span");
    label.textContent = action.label;
    button.append(label);
    if (action.disabledReason !== null) {
      const reason = document.createElement("small");
      reason.className = "action-reason";
      reason.textContent = action.disabledReason;
      button.append(reason);
    }
  }
  function renderMessages(view) {
    messages.dataset["highlight"] = view.highlights.includes("victory")
      ? "victory"
      : view.highlights.includes("score-increase")
        ? "score-increase"
        : view.highlights.includes("first-visit")
          ? "first-visit"
          : "";
    const latestStart = Math.max(view.messages.length - view.latestMessages.length, 0);
    const entries = view.messages.map((message, index) => {
      const latest = index >= latestStart;
      if (isTerminalMessage(message, view.status.mode)) {
        const block = document.createElement("pre");
        block.className = latest ? "terminal-output latest-message" : "terminal-output older-message";
        block.textContent = message;
        return block;
      }
      const paragraph = document.createElement("p");
      paragraph.className = latest ? "latest-message" : "older-message";
      paragraph.textContent = message;
      return paragraph;
    });
    entries.reverse();
    if (entries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted-message";
      empty.textContent = "No new message.";
      entries.push(empty);
    }
    messages.replaceChildren(...entries);
    messages.scrollTop = 0;
    messageAnnouncement.textContent = view.latestMessages.map(formatMessageForSpeech).join(" ");
  }
  function isTerminalMessage(message, mode) {
    return mode !== "Dungeon" && /[\n\t]| {2,}/.test(message);
  }
  function renderVictory(view) {
    if (view.victory === null) {
      victorySummary.hidden = true;
      victorySummary.replaceChildren();
      return;
    }
    const heading = document.createElement("h3");
    heading.id = "victory-heading";
    heading.textContent = "Dunnet conquered";
    const score = document.createElement("p");
    score.textContent = `${String(view.victory.treasures.length)} treasures recovered - ${String(view.victory.score)} / ${String(view.victory.maximumScore)} points`;
    const treasures = document.createElement("p");
    treasures.className = "victory-treasures";
    treasures.textContent = view.victory.treasures.join(" - ");
    const password = document.createElement("strong");
    password.textContent = view.victory.wizardPassword;
    victorySummary.replaceChildren(heading, score, treasures, password);
    victorySummary.hidden = false;
  }
  function renderJournal(view) {
    if (view.journal.length === 0) {
      cluePanel.hidden = true;
      journal.replaceChildren();
      return;
    }
    cluePanel.hidden = false;
    journal.replaceChildren(
      ...view.journal.map((clue) => {
        const item = document.createElement("li");
        const title = document.createElement("strong");
        const text = document.createElement("p");
        title.textContent = clue.title;
        text.textContent = clue.text;
        item.append(title, text);
        return item;
      }),
    );
  }
  function renderLocation(view) {
    closeItemMenu();
    const rows = view.locationSegments.map((row) => {
      const line = document.createElement("span");
      line.className = "location-line";
      for (const segment of row) {
        if (segment.kind === "text") {
          line.append(document.createTextNode(segment.text));
        } else if (segment.kind === "movement") {
          const button = document.createElement("button");
          button.className = "map-token movement-token";
          button.dataset["exitState"] = segment.action.disabledReason === null ? "available" : "blocked";
          button.textContent = segment.text;
          setupActionButton(button, segment.action, segment.action.label);
          attachLocationPreview(button, segment.preview);
          line.append(button);
        } else {
          const button = document.createElement("button");
          button.className = `map-token item-token item-category-${segment.category}`;
          button.textContent = segment.text;
          button.dataset["itemId"] = segment.itemId;
          button.setAttribute("aria-haspopup", "menu");
          button.setAttribute("aria-expanded", "false");
          button.setAttribute("aria-label", `${segment.name}. Choose an action.`);
          button.addEventListener("click", () => {
            openItemMenuFor(button, segment);
          });
          line.append(button);
        }
      }
      return line;
    });
    locationRows.replaceChildren(...rows);
  }
  function renderLatestResult(view) {
    const duplicateMessages = /* @__PURE__ */ new Set([
      view.currentRoom.name,
      view.currentRoom.description,
      gameMessages.onboarding,
    ]);
    const message = [...view.latestMessages]
      .reverse()
      .find((candidate) => candidate.trim().length > 0 && !duplicateMessages.has(candidate));
    if (message === void 0) {
      latestResult.hidden = true;
      latestResult.replaceChildren();
      return;
    }
    const compact = message.replace(/\s+/g, " ").trim();
    latestResult.textContent = compact.length > 160 ? `${compact.slice(0, 157)}...` : compact;
    latestResult.hidden = false;
  }
  function setupActionButton(button, action, accessibleName) {
    button.type = "button";
    button.dataset["command"] = action.command;
    button.dataset["spokenAction"] = action.spokenAction;
    if (action.disabledReason !== null) {
      button.setAttribute("aria-disabled", "true");
      button.title = action.disabledReason;
    }
    button.setAttribute(
      "aria-label",
      `${accessibleName}. Command: ${action.command}${action.disabledReason === null ? "" : `. ${action.disabledReason}`}`,
    );
  }
  function dispatchFromButton(button, pointerActivated) {
    const command = button.dataset["command"];
    const spokenAction = button.dataset["spokenAction"];
    if (command !== void 0 && spokenAction !== void 0) {
      dispatch(command, spokenAction, pointerActivated);
    }
  }
  function openItemMenuFor(anchor, item) {
    if (openItemMenu?.anchor === anchor) {
      closeItemMenu();
      return;
    }
    closeItemMenu();
    const menu = document.createElement("div");
    menu.className = "item-action-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", `Actions for ${item.name}`);
    const title = document.createElement("p");
    title.className = "item-action-title";
    title.textContent = item.name;
    menu.append(title);
    for (const action of item.actions) {
      const button = document.createElement("button");
      button.className = "item-action-button";
      button.setAttribute("role", "menuitem");
      setupActionButton(button, action, action.label);
      const label = document.createElement("span");
      label.textContent = action.label;
      button.append(label);
      if (action.disabledReason !== null) {
        const reason = document.createElement("small");
        reason.className = "action-reason";
        reason.textContent = action.disabledReason;
        button.append(reason);
      }
      button.addEventListener("click", (event) => {
        if (action.disabledReason !== null) {
          return;
        }
        closeItemMenu();
        dispatch(action.command, action.spokenAction, event.detail > 0);
      });
      menu.append(button);
    }
    document.body.append(menu);
    anchor.setAttribute("aria-expanded", "true");
    openItemMenu = { anchor, menu };
    positionItemMenu();
    menu.querySelector("button[data-command]")?.focus();
  }
  function positionItemMenu() {
    if (openItemMenu === null) {
      return;
    }
    const margin = 8;
    const anchorRect = openItemMenu.anchor.getBoundingClientRect();
    const menuRect = openItemMenu.menu.getBoundingClientRect();
    const left = Math.max(margin, Math.min(anchorRect.left, window.innerWidth - menuRect.width - margin));
    let top = anchorRect.bottom + 6;
    if (top + menuRect.height > window.innerHeight - margin) {
      top = Math.max(margin, anchorRect.top - menuRect.height - 6);
    }
    openItemMenu.menu.style.left = `${String(left)}px`;
    openItemMenu.menu.style.top = `${String(top)}px`;
  }
  function closeItemMenu() {
    if (openItemMenu === null) {
      return;
    }
    openItemMenu.menu.remove();
    openItemMenu.anchor.setAttribute("aria-expanded", "false");
    openItemMenu = null;
  }
  function updateSaveControls() {
    saveButton.disabled = storage === null;
    loadButton.disabled = storage === null;
    saveButton.title = storage === null ? "Local storage is unavailable." : "Save current progress";
    loadButton.title = storage === null ? "Local storage is unavailable." : "Load saved progress";
  }
  function openLoadMenu() {
    if (storage === null) {
      renderMessage("Local storage is unavailable, so saved games cannot be loaded.");
      return;
    }
    try {
      renderLoadMenu(storage);
    } catch (error) {
      renderMessage(`Saved games could not be loaded. ${errorMessage(error)}`);
      return;
    }
    loadMenu.hidden = false;
    loadButton.setAttribute("aria-expanded", "true");
    loadMenu.querySelector("button[data-save-action='load']")?.focus();
  }
  function closeLoadMenu() {
    loadMenu.hidden = true;
    loadButton.setAttribute("aria-expanded", "false");
  }
  function renderLoadMenu(targetStorage) {
    const saves = listGameSaves(targetStorage);
    if (saves.length === 0) {
      const empty = document.createElement("p");
      empty.className = "load-menu-empty";
      empty.textContent = "No saved games yet.";
      loadMenu.replaceChildren(empty);
      return;
    }
    loadMenu.replaceChildren(
      ...saves.map((save) => {
        const option = document.createElement("div");
        option.className = "save-option";
        const load = document.createElement("button");
        load.type = "button";
        load.className = "save-load-button";
        load.dataset["saveId"] = save.id;
        load.dataset["saveAction"] = "load";
        load.setAttribute("role", "menuitem");
        load.textContent = save.label;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "save-delete-button";
        remove.dataset["saveId"] = save.id;
        remove.dataset["saveAction"] = "delete";
        remove.setAttribute("role", "menuitem");
        remove.setAttribute("aria-label", `Delete saved game: ${save.label}`);
        remove.textContent = "x";
        option.append(load, remove);
        return option;
      }),
    );
  }
  function loadSave(saveId) {
    if (storage === null) {
      return;
    }
    try {
      const save = loadGameSnapshot(storage, saveId);
      closeLoadMenu();
      if (save === null) {
        renderMessage("That saved game is no longer available.");
        loadButton.focus();
        return;
      }
      state = save.state;
      const loadMessages = [`Loaded: ${save.label}.`, createGameView(state).currentRoom.description];
      const saveError = persistGameState();
      if (saveError !== null) {
        loadMessages.push(saveError);
      }
      render(createGameView(state, loadMessages));
      speak(loadMessages.join(" "));
      loadButton.focus();
    } catch (error) {
      closeLoadMenu();
      renderMessage(`The saved game could not be loaded. ${errorMessage(error)}`);
      loadButton.focus();
    }
  }
  function deleteSave(saveId) {
    if (storage === null) {
      return;
    }
    try {
      const save = loadGameSnapshot(storage, saveId);
      if (save === null || !deleteGameSnapshot(storage, saveId)) {
        renderLoadMenu(storage);
        return;
      }
      renderLoadMenu(storage);
      const nextButton = loadMenu.querySelector("button[data-save-action='load']");
      if (nextButton === null) {
        closeLoadMenu();
        loadButton.focus();
      } else {
        nextButton.focus();
      }
      renderMessage(`Deleted saved game: ${save.label}.`);
    } catch (error) {
      closeLoadMenu();
      renderMessage(`The saved game could not be deleted. ${errorMessage(error)}`);
      loadButton.focus();
    }
  }
  function renderMessage(message) {
    render(createGameView(state, [message]));
    speak(message);
  }
  function speak(text) {
    if (!speechAvailable || !speechToggle.checked || text.length === 0) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }
  function persistGameState() {
    if (storage === null) {
      return "Local progress is unavailable, so this change cannot be remembered.";
    }
    try {
      saveGameState(storage, state);
      return null;
    } catch (error) {
      return `Local progress could not be saved. ${errorMessage(error)}`;
    }
  }
  function createFreshGameState() {
    return createGameState(() => Math.random());
  }
  function persistSpeechPreference() {
    if (storage === null) {
      render(createGameView(state, ["The read-aloud preference cannot be remembered."]));
      return;
    }
    try {
      saveSpeechPreference(storage, speechToggle.checked);
    } catch (error) {
      render(createGameView(state, [`The read-aloud preference could not be saved. ${errorMessage(error)}`]));
    }
  }
  function errorMessage(error) {
    return error instanceof Error ? error.message : String(error);
  }
  function requireElement(selector) {
    const element = document.querySelector(selector);
    if (!(element instanceof HTMLElement)) {
      throw new Error(`Missing interface element: ${selector}`);
    }
    return element;
  }
})();
