# Project Proposal — Marathon Tracker App

**Department of Computer Science**
**CPSC 490 Undergraduate Seminar in Computer Science — Proposal for Capstone Project**

**Group 11 — 5 Guys **  Sponsor: independent
Authors: Chavez, Marco (markachavez2003) ,Covarrubias, Roberto (robertocovarrubias24), Castillo, Jaime (basikgoalz), Phan, Cardin (card1n) , Contreras, Luis (lcontreras18)
Date: 2026-09-30
Repository: https://github.com/markachavez2003-lab/CPSC490-G11-5Guys

> **This file is the proposal document, not a README.** Its section numbers,
> titles, and guidance are copied from the course Word template, so it
> converts cleanly for Canvas submission. Write continuous academic prose —
> no task lists, no emoji, no repo jargon.
>
> Each section below opens with the template's own guidance in a quote block.
> **Delete the quote blocks and every 〈bracket〉 before submitting.**
>
> **Getting this into the Word template for Canvas.** The template numbers
> its headings **automatically** (a multilevel list: top-level sections at
> level 1, *Related Work* and *Problem Statements* at level 2). The numbers
> typed below exist so the repo copy is readable and checkable — so when you
> move the text into Word, do not end up with both sets.
>
> The reliable route, and the one most teams should use: **open the course
> template and paste your prose section by section**, leaving Word's own
> numbering to do the numbering. Ten minutes, no surprises.
>
> If you prefer to convert, `pandoc` can do it (install with
> `winget install pandoc`):
>
>     pandoc proposal/proposal.md -o proposal.docx --reference-doc="CPSC 490 Project Proposal Template Fall 2026.docx"
>
> Then in Word: delete the typed `0.` / `1.` / `1.1` prefixes (Word re-adds
> them from the list), and set *Related Work* and *Problem Statements* to the
> template's level-2 heading so they number as 1.1 and 1.2. Check figure
> placement, then submit.
>
> Either way, keep this Markdown copy current — it is what peer review and CI
> can actually read. If your team writes in Word instead, commit the `.docx`
> here as well.

---

## 0. Abstract

> The primary purpose of abstract is to help the reader understand the main
> message of current document (proposal in this case) without reading the
> entire document. Therefore an abstract should include at least one or two
> paragraph of background (or motivation) information for the project, a
> brief description of the problem you are trying to solve in this proposal,
> a proposed ideas or solutions, the significance of your proposed idea
> elaborating why the proposed idea is non-trivial, significant, or
> beneficial in one or two paragraphs, the project goals and outcomes in one
> paragraph, and a brief description of what you will discuss in this
> proposal, giving a brief outline of this document in 1-2 sentences in one
> paragraph. Abstract should not exceed one page. Any abstract exceeded
> one-page limit must be shortened.

Marathon runners rely on GPS devices, such as smartphones and watches, to track routes, distances, and running times. Although existing running apps provide tools for recording and reviewing this information, some of those apps may rely on specialized equipment or features that may increase the cost of entry for runners looking to find more detailed performance analysis. The widespread use of smartphones provides an opportunity to develop a more accessible approach to collecting and analyzing running data.

This project proposes a mobile application that uses GPS data and machine learning to analyze an individual's running performance. The app will record a runner's route and time and use publicly available marathon data, such as routes and performance times, as a baseline for analysis. By comparing an individual's running data with existing performance data, the system will explore methods for identifying more efficient running patterns and routes.

The proposed systen is significant because it combines commonly available smartphone technology with data-driven analysis rather than requiring specialized tracking equipment. The project aims to demonstrate how publicly available marathon data and machine learning techniques can be incorporated into an accessible running application. The outcome of this project will be a functional prototype capable of collecting GPS-based running data, storing performance information, and providing analysis based on the collected and publicly available data.

## 1. Introduction

> Describe the necessary background on the project field to help the reader
> understand the field. Assume the reader has B.S. degree in computer science
> but not necessary knowledgeable in the selected area. You may also briefly
> describe motivation of the project if any.
>
> Specify the problem identified and to be solved in this project, the
> importance or usefulness of the problem solving or project. Further
> describes what makes your proposal different from existing ones.


During a marathon event, runners track their distance and routes through GPS coordinates, with the use of watches and smartphones as tracking devices. These distances play a large role in the way the event takes place, as they determine routes, pacing, mile markers, and event meeting points between the runners and in-person supporters. 

In the modern day, there exist numerous apps which all contain different methods of tracking an individual's path traveled and time. These running apps are usually tailored with individual runners in mind. More often than not, the data recorded is saved, allowing for sharing after the runner has finished.

Moreover, most smartphones contain built-in GPS systems that allow people to walk, drive, and cycle to their areas of interest with high levels of accuracy [1]. This, in conjunction with the ability to create custom software that interacts with databases and online storage, creates the opportunity to build software tailored to runner and supporter engagement.


Problem & Difference
The problem is that the cost to entry for these softwares either cost too much or require proprietary equipment to track where youre running. By using something you have every day, such as a smart phone, we will be able to use GPS data to map routes, store logs, and develop running styles. We plan to implement machine learning into the program somehow to make it stand out, whether to have algorithms optimize running patters, or routes. We plan to have this app be a hub for runners, or just people who exercise. 
 
### 1.1 Related Work

> Describe the related or existing work in detail. This section is like a
> survey on the selected problem or topic.

〈Your survey. Cite with bracketed numbers matching §8 — every reference must
be a source your team has actually read.〉

For our project, we decided to do a marathon tracker app. Now this idea isnt a new idea, but we decided to have our own unique twist to it. There are currently several applications that allow users to track their running routes, distances, and performance using GPS technology. I will go into detail of some popular running apps below with Strava or Alltrails. While these applications share similar tracking features, the similarities stop here. For our app, we focus more on  running performance, route navigation, and user interaction. By going through the features of competitors, we can see how our Marathon Tracker project can provide a different experience for runners and outside viewers.

Strava [2] is a fitness tracking application that allows users to record their running routes, distances, pace, and other performance statistics. One of its focuses are it's social features which let you share completed activities and interacting with other users. Although Strava supports live location sharing through its Beacon feature, our project aims to provide a different experience by allowing runners to create posts during a race that outside viewers can follow through a shared webpage link.

Nike Run Club [3] is another running application that provides GPS tracking and guided training plans. Unlike Strava, Nike Run Club focuses more on helping runners improve through coaching and structured workouts. Our project aims to connect runners with their supporters by allowing them to share updates throughout their runs. We also plan to implement ai models to help users improve their running, allowing for live on the go coaching.

AllTrails [4] is an outdoor navigation application that I have some experience using, and has a unique feature that could be useful to our app. It allows users to discover trails and track their routes using GPS. Alltrails focuses on mapping routes using GPS unlike Strava and Nike Run Club. The cool thing about it however is that since it uses gps, you are able to track where you are even in the wilds without data. It uses a large collection of trails from users to map routes. While we plan on having users contribute their routes, the ability to share locations with others live, and add post is unique to our app. 


| Existing approach | What it does | Pros | Cons | Why ours differs |
|---|---|---|---|---|
| Strava [2] | Tracks GPS routes, running statistics, and social activities. | Strong tracking features, route planning, and community interaction. | Some advanced features require a subscription. |  features require a subscription. | Our app allows runners to create posts during a race that supporters can view through a shared webpage link. |
| Nike Run Club [3] | Tracks runs and provides guided workouts and training plans. | Free training features, GPS tracking, and coaching. | Less focused on customizable data analysis. | Our app focuses on connecting runners with outside viewers through updates posted during a race.|
| AllTrails [4] | Route discovery, GPS navigation, trail information | The ability to be used without cell service using gps | Some navigation features require payment, also less focused on running performance | Our app combines GPS tracking with a webpage where supporters can follow updates from runners during an event. |

While all three of these apps have a broad running app focus, they specialize in different aspects. Our project plans to focuses on allowing runners to create race specific posts that outside viewers can follow through a dedicated webpage.

Our Marathon Tracker project's goal is to address this difference by creating an application that connects runners with their supporters during a race. Runners will be able to record their routes and performance using GPS while also creating posts that provide updates throughout the event. These updates will be accessible to outside viewers through a shared webpage link, allowing friends and family to follow the runner's experience without needing to participate in the race themselves. We also plan to explore machine learning techniques to analyze running performance using publicly available marathon datasets. By combining GPS tracking, runner-generated updates, and data-driven analysis, our project aims to provide an accessible platform for both runners and their supporters.



### 1.2 Problem Statements

**P1: Difficulty tracking runners during marathon events.** During a marathon, it can be difficult for spectators to keep track of a runner's location and progress throughout the race. This becomes especially difficult during larger events where runners are spread out across different parts of the course. As a result, friends and family may have trouble knowing where a runner is or when they might reach a certain location.

**P2: Lack of communication between runners and spectators.** Most running applications focus on tracking an individual's distance, pace, and overall performance. While this information is useful for runners, it does not always provide a way for spectators to stay updated during an ongoing race. This makes it harder for friends and family who cannot attend the event to follow along with a runner's experience.

**P3: Difficulty predicting runner pace and finish time.** Although many apps are able to calculate the average pace of runners for a given race, most apps are unable to determine the variance at each mile. During a race, runners can either slow down or speed up at any point in time throughout the event. Since each mile could differ, most calculations fail to account for changes in pace, meaning predictions based solely on an average pace leave out information on the final time such as time gained or lost.

| Problem | Addressed by |
|---|---|
| P1: Difficulty tracking runners during marathon events | Goal 1: Live Runner Tracking |
| P2: Lack of communication between runners and spectators | Goal 2: Posts and Shareable Web Page |
| P3: Difficulty predicting runner pace and finish time | Goal 3: Race Time Prediction |

## 2. Goals and Objectives

This project is to create an application which allows runners to track their locations live, be informed of predicted race times, and share posts for a live race. Next, we will allow spectators to view the race data through webpages created for each race. 

We plan on achieving this through our goals and objectives, which are the overarching main ideas of the application and the measurable end results that can be used to determine how close we were to delivering on our promises for this project. First, a goal is the overall idea we want this application to accomplish, an example being Live Runner Tracking. Next, we have objectives which serve as measurable and testable benchmarks that contribute to the goal we set. An example of this would be "Track position during live event using phone, updating the position every 5 seconds." If the previously mentioned objective is successfully tested, we can conclude that we have made progress in this project, and this method can be used to gauge how successful we will be in completing this project.

The next thing to note is that each goal was created for solving a specific problem. Moreover, Live Runner Tracking was created to address P1, because live marathon races have different participants and span multiple miles. Knowing a runner's exact location would allow spectators invested in this runner's progress to become engaged in the race.

The next goal, Posts and Shareable Web Page, addresses P2 and tackles two main issues. The first is that as runners make progress throughout the race and reach certain milestones, such as the next mile from the last, people are unable to know the status of the runner. Details such as messages and images from the runner would provide spectators with updates on the state of the runner and how the event is progressing, which adds to the level of engagement set by the application. The next problem this goal tackles would be displaying that information, which is covered through webpages. By generating pages for each runner during a race, spectators will be able to click on a simple link which will allow them to view all the details of the event including the posts, location, and route covered by the runner.

Lastly, we have our third goal, which is Race Time Prediction. This particular goal addresses P3 and was created to allow runners and spectators to see how the runner is performing during a race by calculating when the runner would be expected to finish a race given the variability in pace between miles instead of a broad average pace calculation.

### Goal 1: Live Runner Tracking
This goal allows for runners in a marathon to have their current position tracked through the application. This goal directly solves the P1 problem statement, which involves the inability to know an individual's exact location in a race. More specifically, these races tend to have numerous participants, which makes it harder to find a specific runner of interest through the numbers alone. Similarly to the number of people being an issue, the number of miles plays a role in the difficulty of finding a runner, as the distance becomes a physical barrier to spectators.
[[epic:#4]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/4)

**Objective 1.1: Track position during live event using phone, updating the position every 5 seconds.** The application will use the runner's mobile device to accurately track the user's position. This data will be uploaded to a database, which will need to be updated every five seconds to store the runner's latest position. [[story:#28]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/28)

**Objective 1.2: Display position of runner and route every 5 seconds.** The positional data saved into the database from Objective 1.1 will be displayed to reveal the current position and route taken by the runner throughout the event. This data will need to be updated within 5 seconds constantly in order to have the most up-to-date position and route. [[story:#29]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/29)

### Goal 2: Posts and Shareable Web Page
This goal tackles problem statement P2, which mentions how people who can't attend the event are left out from supporting their runner of interest. More specifically, modern running apps available in the market allow people to share their progress through web links but only provide information important to the runner. Through the implementation of posts and shareable webpages, supporters would be included in a more engaging medium, which allows the runner to communicate with others through posts while also showing their progress throughout the race.
[[epic:#26]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/26)

**Objective 2.1: Allow runners to share posts into public web pages which will contain images and text uploaded by the user at each mile with a limit of 1 photo and 100 characters of text.** Runners will be given the ability to upload posts for each mile. These posts serve as a form of one-way communication between the runner and spectators. These posts will contain an image and text with a maximum of 100 characters to make the messages brief for the runner's convenience. [[story:#30]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/30)

**Objective 2.2: Display each post within 10 seconds of user upload.** The posts need to be visible to the spectators within 10 seconds in order to keep the viewers informed about the progression of the race within a reasonable amount of time. The 10 seconds is a manageable gap for the database to handle while still being short enough to inform the spectators after the post is submitted. [[story:#31]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/31)

### Goal 3: Race Time Prediction
This goal solves the P3 problem statement, which involves determining a runner's race time prediction and the different ways it can be done. Since the final prediction can often be done by using the average pace, it leaves out room for accuracy dependent on the changes from a mile-to-mile basis. Moreover, if a runner changes their speed across different points of the race, the average pace wouldn't give users the full picture of what's happening throughout the race. By using information from their past runs and current ones, the pace calculation would become better as more data is used to predict whether the user's estimated finish time is accurate by also comparing it with the previous races with a 5 percent margin of error.
[[epic:#27]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/27)

**Objective 3.1: Determine runner's pace using past and current runs. Pace is shown every 10 seconds.** The location of the runner will be used to calculate the pace the user is running at, which would help inform the runner about their performance. These calculations will be made as the race progresses, which requires the databases to be updated every 10 seconds as a means of having the most current pace presented to the user. [[story:#32]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/32)

**Objective 3.2: Predict the finish time of a race within a 5 percent margin of error against previous races.** After the race prediction is made and the runner finishes, the predicted time and their true time will be compared to determine how accurate the prediction was. This comparison must fall within a 5 percent margin of error to determine the accuracy of that prediction. A calculation outside that margin would mean our methods of calculating the end prediction were too far off and would need improvement. [[story:#33]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/33)

## 3. Proposed Approaches

For our project, we plan on creating a marathon tracking system that allows runners to share their location while participating in a race. We want to have a mobile app for runners and a separate website for spectators to follow along. The app will track the runner's progress throughout the race, while the website will allow spectators to see where the runner is and their estimated finishing time. Our main goal is to make it easier for people to follow someone during a marathon without having to be there in person.

Another approach we could have taken was making one app that both runners and spectators could use. This would allow everything to be in one place and could make things easier to manage. However, this would also mean that spectators would have to download an app just to follow someone during a race, which might not be convenient for everyone.

We decided to go with two separate options because runners and spectators are using the system for different reasons. Runners need a way to track their location and progress, while spectators mainly want to see how the runner is doing. By having a separate website, spectators can simply open a link and follow along without downloading anything. Even though this might mean more work for our team, we think it would make the system easier to use for everyone.

## 4. Required Environment, Resources, and Planned Activities

Specification Document: [Posts and Shareable Race Page](../docs/specs/posts-and-shareable-page.md)

### Data Model and Flow Diagrams

The proposed Marathon Tracker App design is documented
in [Data Model and Flow Design](../docs/design/data-model.md).

Figure 1 shows how GPS data moves from the runner
application through Firebase to the spectator webpage.

Figure 2 shows the relationships between runners,
runs, GPS locations, and posts.

Figure 3 shows how runners and spectators navigate
their respective application screens.

These diagrams represent the proposed design and
may be updated as development progresses.

**Marathon Tracker Tech Stack**

**Frontend: Mobile App/ Spectator webpage**


The team is planning to use React Native and Expo to develop the runner mobile application. React Native allows the team to build an application for both Android and iOS using JavaScript instead of having to develop two separate applications. Expo provides built-in tools that make development easier and help with access to a phone's GPS capabilities. These technologies will allow the team to achieve its goal of tracking a runner's location during a marathon.

The team is planning to use Expo Location to access a user's GPS information from their mobile device. This will allow the application to collect location coordinates that would then be used to track the runner's distance and pace during a marathon. Expo Location also works with React Native and Expo, making it easier to integrate GPS tracking into the mobile application.

The team plans to use React Native Maps or Mapbox to display runners' live locations and routes during a marathon. This will allow spectators to view a runner's live location and follow their progress throughout the race. Both mapping tools work with React Native, making them possible options for map integration into the mobile application.

The team plans to use Firebase to connect the runner mobile application to the backend. Firebase will allow the application to store information such as race details, runner posts, and GPS location data. The information will then be used to update the spectator webpage so that spectators can follow a runner's progress in real time throughout the marathon.

The team plans to use React to develop the spectator webpage. This will allow spectators to view runners' locations and race updates. Firebase Hosting will be used to make the webpage accessible online through a shared link. These technologies will allow the team to create a webpage that connects with the Firebase backend and correctly displays race information to spectators.

**Backend: Firebase**
The team plans to use Firebase Authentication to manage runner accounts and allow users to securely sign into their accounts. Firebase Authentication works with the other Firebase services selected for the project. This makes it easier to manage user accounts and race information.

The team plans to use Python to develop and test the race time prediction feature. Python will help the team develop an algorithm to calculate estimated finishing times based on a runner's pace and race progress. This feature is planned for a later stage of development.

**Database**
The team plans to use Firebase Firestore as the main database for the marathon tracking application. Firestore will store information such as runner data, race details, GPS locations, and posts. Since Firestore is related to Firebase it becomes easier to connect the database with the mobile application and spectator webpage.

The team plans to use Firebase Cloud Storage to store photos uploaded by runners during their marathons. This will allow runners to attach images to their race updates and make them available to spectators. Firebase Cloud Storage also works natively with other Firebase services used in the application.

**Development**
The team plans to use Visual Studio Code for writing and editing the application's code. GitHub will be used for version control and collaboration between team members. Android Studio will help the team test the mobile application using an Android emulator, while Google Colab will be used to develop and test Python code for race time predictions.

For the tech stack diagram, see [Tech Stack Diagram](../docs/design/techstack_diagram.png).
Finishes [[task:#48]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/48)

**Diagrams belong in this section.** Include at minimum a high-level
architecture diagram and a system (context) diagram; add the ER/EER model and
a data-flow diagram where they help the reader understand what you are
building and what it depends on. Draw them with any graphical tool
(Lucidchart, draw.io, Miro, Mermaid, ERDPlus, Figma), keep the authoritative
copies in `docs/design/` with both editable source and exported image, and
reference them here.

The live tracking design uses the runner's phone and device GPS as its input,
a position service to validate and distribute updates, and a position store to
retain the latest position and route samples for spectator applications.
Figure 1 shows the major system components, Figure 2 shows the application
boundary and external actors, and the live update path for both the current
position and route is detailed in Figure 3.

```mermaid
flowchart TB
  gps[Device GPS / location service]
  subgraph system["Live runner tracking system"]
    runnerApp[Runner mobile app]
    positionService[Position service]
    positionStore[(Position and route store)]
    spectatorApp[Spectator client]
  end
  gps --> runnerApp
  runnerApp -->|position update every 5 seconds| positionService
  positionService --> positionStore
  positionService -->|live position and route| spectatorApp
```

*Figure 1 — High-level architecture for live runner tracking. The runner app
collects GPS samples, the position service processes them, and the position
store retains the current position and route for spectator clients.*

```mermaid
flowchart LR
  runner([Runner])
  spectator([Spectator])
  gps[Device GPS / location service]
  subgraph system["Live runner tracking system"]
    apps[Runner and spectator applications]
    service[Position service and store]
  end
  runner -->|starts tracking| apps
  gps -->|location samples| apps
  apps -->|authenticated updates and queries| service
  service -->|current position and route| apps
  apps -->|view progress| spectator
```

*Figure 2 — System context for live runner tracking. The runner, spectator,
and device GPS provider are external to the position tracking system.*

```mermaid
sequenceDiagram
  participant GPS as Device GPS
  participant Runner as Runner app
  participant Service as Position service
  participant Store as Position store
  participant Spectator as Spectator client

  loop Every 5 seconds while tracking is active
    Runner->>GPS: Request location sample
    GPS-->>Runner: latitude, longitude, timestamp, accuracy
    Runner->>Service: Send authenticated position update
    Service->>Store: Save position and append route sample
    Store-->>Service: Position saved
    Service-->>Spectator: Publish updated position and route
    Spectator->>Spectator: Refresh displayed position
  end
```

*Figure 3 — Live position update sequence. The runner phone supplies GPS
samples, the position service stores and distributes them, and the spectator
client refreshes its view while tracking remains active.*

The complete architecture, separately captioned context and sequence diagrams,
and planned component responsibilities are authoritative in
[`docs/design/architecture.md`](../docs/design/architecture.md).

### Specification and design documents

**Every specification and design document the team writes is listed here**
with the objective it serves. This section is the index of the project's
technical detail: §3 holds the argument, §4 holds the documents that make it
buildable. CI gate G9 fails if a documecode proposal/proposal.mdnt exists in `docs/specs/` or
`docs/design/` that this section does not link.

| Document | Kind | Covers | Issues |
|---|---|---|---|
| [Data Model and Flow Design](../docs/design/data-model.md) | design | GPS data flow, runner data model, and screen navigation | [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47) |
| [Live Runner Tracking](../docs/specs/live-runner-tracking.md) | specification | Requirements for tracking runner| [[task:#43]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/43) |
| [Race Time Prediction](../docs/specs/race-time-prediction.md) | specification | Goal 3: Race time prediction, Objectives 3.1 and 3.2 | [[task:#45]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/45) |
| [Posts and Shareable Page](../docs/specs/posts-and-shareable-page.md) | specification | Runners are able to upload posts to public webpage for their race | [[task:#44]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/44) |

**Goal 3: Race Time Prediction.** Our team plans to estimate a runner's finishing time using their current pace and previous running data when available. The system will update the displayed pace every 10 seconds during active tracking and adjust the estimated finishing time when the runner's pace changes. Our goal is to keep the prediction within a 5% margin of error. We will test this feature using sample running data to check the pace calculations, prediction accuracy, and how the system handles missing information. The full requirements and acceptance criteria can be found in the [Race Time Prediction Specification](../docs/specs/race-time-prediction.md).





〈The scaffold ships `docs/specs/example-spec.md` and
`docs/design/example-design.md` as worked examples — read them, then delete
them once you have your own, and list yours here.〉


## Prototype Implementation — Firebase, GPS Tracking, and Spectator View

**Firebase set-up / testing**
We will create the firebase enviorment through firebase console.

### Firebase Setup and Testing

Our prototype uses Firebase Firestore to store and retrieve runner data. To set up i just created an account, and created new Firebase enviorment for project.

Through the project's console, you can add different datasets, since our database uses firebase firestore, you navigate to Database and Storage within the console and add a new database "Firestore".

Once the database is created it automatically gives me .env key values for linking to the firestore database system. I will copy this down and send to all group members.

#### 1. Install dependencies (If not already done above)

From the prototype/ folder:

```bash
npm ci
```
#### 2. Configure Firebase

Copy .env.example into a new .env file and enter the Firebase configuration values provided by the team. Do not commit .env.

#### Firebase smoke testing
Next we want to test if the firestore database can properly connect to our project's prototype. I created a collection inside the firestore and marked it as a true boolean value called prototype_status. Then coded up a test to import firebase from prototype, and try to access the prototype_status value. If it connects then teh test worked meaning smoke test passed.

Make sure the Firestore document prototype_status/connection exists with the Boolean field ok: true and that its security rules allow reading it.

From the prototype/ folder, run:

```bash
node --env-file=.env firestore-smoke-test.mjs
```

Expected output:

```bash
PASS: Firestore connection works!
```

#### 4. Run the application

```bash
npm start
```

Follow the Expo instructions to open the application on a supported device or emulator.

Firebase connection and smoke test (#61, PR #75)

### Prototype Implementation of GPS & Spectator

Our implementation of GPS and Spectator won't be completely set up, since this is only for the prototype stage.

GPS tracking works as follows. First, we have a button that enables the tracking feature. This button lets the user know when tracking has started and stopped. Between the start and stop states, the following happens.

The GPS coordinates of the user are tracked through the hardware available on the device. Since our app is designed for phones, it relies on the accuracy of the phone's GPS to find a person's exact location. Likewise, this feature relies on Expo's location feature, which is one of the tools used to build this application. Currently, the app tracks the path followed by the user, and then it uses that data and uploads it directly to the database. This design was created in order to meet the upload criteria of uploading to the database every 5 seconds.

On the other hand, we plan on improving this design through the use of batches to upload locally saved data points. This new addition to the design would be used in order to reduce the load on the database itself by saving data locally and then uploading the path traveled, which reduces the number of requests to the database. Additionally, this feature would improve the battery usage of the device, as the constant use of GPS tracking and uploading to the database would be removed altogether. Although this new plan would create all these pros, a balance would be needed to resolve the caveat of longer delays as we increase the interval chosen to better alleviate the stress on both the device and the database. In this case, a time will have to be selected that feels live for spectators while providing the most benefits to the runner and the database.

Moreover, the data sent to the Firebase database is as follows: run_id, latitude, longitude, and recorded_at. These basic data points form the skeleton of the project, as the run_id separates each individual race instance, from when the button to start the race is enabled until it is disabled, from the next. The latitude and longitude work together to form the user's exact location, and recorded_at is a simple timestamp for when the GPS coordinates were taken.

In the event that tracking is unable to work, the user will receive a message through their screen with an error. Furthermore, if tracking happens to lose connection at any point during the race, we plan on notifying the user similarly to the warning mentioned earlier.

During testing, we performed two different kinds of tests: the first was through the use of Git, which required the use of npm test, and the next was through an actual phone using Expo. The first test was done before linking the app to the Firebase database; we used mock data to simulate a race event. This mock data allowed us to act as though we had established an actual connection with Firebase, giving us a means of testing our prototype before writing to the actual database itself. The second test did establish a connection with the database and allowed the device's GPS to be tested.

In our first test, we found that the use of fake GPS coordinates and a fake connection to Firebase allowed us to prove that the start and stop feature and saving every 5 seconds passed.

For the second test, we used Expo Go to create an actual running application on a phone, which allowed for real GPS data to be tracked. We found in this test that the app managed to properly simulate the event, as the buttons mentioned earlier functioned as expected, with a start and stop state controlling the start of the race and the device's use of GPS tracking; however, the error regarding permission appeared on screen, as a writing connection was prevented by the rules in the Firebase console. After this feature is enabled, the device's OS itself will prompt the user for permission to start tracking their exact location. Moreover, the data was displayed on the user's screen showing the simulated pace. Although this test allowed us to visually see simulated race pace data and use actual GPS coordinates, writing to the database was unsuccessful, as the rules within the Firebase database were not updated to allow for writing onto the database. This means we were able to establish a connection with the database but were unable to add data to it until the rules within the console itself were updated.

Furthermore, the user's GPS coordinates are saved in 5-second intervals. In the event that the start button fails to work, nothing happens, so the tracking doesn't work. More specifically, if the user does not allow the app to have permission to use the GPS on their device, the tracking will not work and nothing will be written to the database. Next, the stop button reliably stops the active tracking of the user's location, stopping the saving of their exact coordinates.

It's also worth noting that in the future we plan on adding a feature which allows for the constant use of GPS tracking regardless of the state of the device. Exiting the application will stop the tracking, meaning background services will need to be added in order to make this app more reliable, as runners shouldn't have to be constantly monitoring the app. [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59) [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[task:#64]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/64) [[task:#93]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/93)

For the spectator view, we plan to use React to create a webpage that retrieves the runner's location from Firestore. Mapbox will be used to display the runner's position on a map. The webpage will update the runner's position every five seconds, allowing spectators to follow their progress through a shared link without needing to install the mobile application.

GPS, Spectator, & Firebase implementation documentation is tracked under [[task:#62]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/62).


### Planned activities — the work items

The goals and objectives live in §2 as epics and user stories. **This section
links every *other* work item: features, enhancements, bugs, tasks, and
sub-tasks** — the concrete activities that deliver those objectives. CI gate
G8 fails if such an issue exists that this section does not link.

**Specifications.** We will define the live runner tracking, posts, sharable web page link, and the race prediction. This will be done in sprint 2. This design will deliver testable requirements for the tools used to link these goals together. [[task:#43]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/43) [[task:#44]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/44) [[task:#45]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/45)

**Design Diagrams.** We will create diagrams showing the architecture of the system as a whole. This will include how data is wrangled saved and displayed. This will be done in sprint 2. These diagrams will deliver a visual representation of the backend design. [[task:#46]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/46) [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47)

**Tech Stack.** The tools and services used for this project will be react native along with expo for the mobile developmnet. The backend will be made using firebase for a db, storage, and auth. Next mapbox will be used to display the live map, and python will be used for the race time prediction. This will be done is sprint 2. This tech stack will deliver the neccesary tools to build the our protype.[[task:#48]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/48)

**Prototype Skeleton.** Within the protoype folder we will create files necessary to build the application. This will be done in sprint 2. This prototype skeleton provides us with a means to connect our tools and services. [[task:#49]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/49)

**Proposal Fixes.** Removed old bare reference from proposal which is an old task refence §1.1. Done in sprint 2. This delivers a correct link. [[task:#42]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/42)

**Sprint 1 proposal writing.** Our team got together for our first meeting and discussed the project idea with its key features. We wrote the proposal cover fields and filled the abstract. In addition, the introduction and background were written, as well as the problem and how our project differs from others. The related work and comparative table were also done. The problem statements were completed, and the goals and objectives were written. Lastly, the conditions for the homework 5 deadline were met. All of these were completed for Sprint 1, and each delivered updates to proposal.md as a deliverable.
[[task:#7]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/7) [[task:#17]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/17) [[task:#8]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/8) [[task:#9]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/9) [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13) [[task:#37]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/37) [[task:#3]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/3) [[task:#34]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/34) [[task:#1]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/1) [[task:#2]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/2) [[task:#6]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/6)


**Repo and board upkeep.** We created the sprint board and configured it. The GitHub usernames for each group member were added to the README, in addition to an explanation of what our application is. Lastly, we merged leftover work from the develop branch into main. These issues were completed between the first and second sprints, with the deliverables being the README.md and the proposal.md. The merge from develop to main also contained the instructor's fix to automated repo checks. Moreover, issue 88 was created in Sprint 4 to fix citation issues from Sprint 1 and merging from develop into main without properly citing issue 21 from Sprint 2.
[[task:#20]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/20) [[task:#40]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/40) [[task:#38]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/38) [[task:#21]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/21) [[task:#88]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/88)




**Sprint 3 prototype.** We will connect the app to a Firebase db and run a test to confirm data is transferred correctly. The placeholder test for the CI will be updated to test our code. In addition, the GPS data to and from the Firestore db will be built and tested to meet our 5 second update and live spectator view criteria. These updates will be made during Sprint 3, and the deliverables will be files within the prototype/ folder, which will be used to form a demo prototype application.
[[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[task:#64]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/64) [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59) [[feature:#69]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/69)

**Sprint 3 writing and process.** We will write our approaches, environment, and implementation details within the proposal. In addition, the summary for live tracking, posts, and race time will be written in the specs. Lastly, issue links will be added in the proposal with a Sprint 2 write up. This will be done for Sprint 3, with the deliverables being updates to the proposal.md and the specs.
[[task:#65]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/65) [[task:#72]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/72) [[task:#70]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/70) [[task:#73]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/73) [[task:#66]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/66) [[task:#62]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/62) [[task:#58]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/58) [[task:#60]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/60)

**Sprint 4 prototype.** Our group will add features to allow for runners to upload a post that includes images and text to the db. The uploaded posts will display for spectators within 10 seconds. In addition, the route taken by the runner will be shown on the map. Lastly, the runner's baseline time will be used for comparison against the latest time for pace calculations. This will be done during Sprint 4. The deliverables will be in the prototype/ folder with the additions of code.
[[feature:#63]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/63) [[feature:#74]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/74) [[feature:#67]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/67) [[feature:#68]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/68) [[feature:#71]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/71)

## 5. Project Outcomes

> Describe the outcomes or deliverables, e.g., final project report, user
> manuals, source code, data or database files, etc.
>
> Note: the deliverables always include the team GitHub repository, which
> must already contain prototype v0 (a thin end-to-end proof-of-concept,
> however small, running when this proposal is submitted). Briefly describe
> what your v0 demonstrates and how to run it.

〈**One or two paragraphs** explaining the project outcome overall — what will
exist when the project is finished, and what it will let someone do. Keep it
prose, not a checklist; name the deliverables inside the paragraphs, and say
briefly what prototype v0 demonstrates today and how to run it.〉

## 6. Project Timeline

> Identifies tasks (project objectives) to be performed, milestones to be
> met, and the estimated number of hours for each task.

〈**This is the plan for CPSC 491 next semester — the implementation timeline,
not this semester's proposal work.** Identify the tasks (your objectives from
§2), the milestones, and the estimated hours for each, in the order they will
be built. State the assumptions it rests on (sponsor availability, data
access, hardware).〉

| Task (objective) | Milestone | Owner | Est. hours | Spring phase |
|---|---|---|---|---|
| 〈…〉 | 〈…〉 | 〈…〉 | 〈…〉 | 〈…〉 |
| 〈…〉 | 〈…〉 | 〈…〉 | 〈…〉 | 〈…〉 |

〈Do **not** put this fall's four proposal sprints here — those live on the
project board and in `docs/sprint-reviews/`. This section answers "how does
the system actually get built next semester?"〉

## 7. AI Usage

Claude, ChatGPT, and Copilot were tools used for different jobs throughout this project. The first thing to note is that they were used for grammar checking and drafting pull requests. All the writing in the proposal was written by hand, and no drafts generated by AI were used within this proposal. However, AI was used to generate text and reference issues within the repo to aid our team throughout the project. The results from the AI were fact-checked by each team member before submitting their work. Tests such as debugging and checking the accuracy of specific results were verified by each individual and reviewed by a different team member unrelated to the pull request before approval. More specifically, the prototype code base was tested using Jest and pytest to determine if the scenarios the code would run would work as intended. Furthermore, once a prototype was run on a phone using Expo Go, the result was tested using the actual software to determine where things failed. In terms of work produced by AI, all of the prototype code was written by AI, and 1/3 of PR descriptions were written by AI. None of the proposal was written by AI, as it had to be written by hand, meaning AI could only be used for grammar and punctuation within the proposal. Similarly, files such as specs used AI for the same purpose.

## 8. References

[1] Osborne, A., Mossman, H., Caporn, S., and Coulthard, E. Comparing the accuracy and precision of smartphone and specialist handheld GNSS receivers for use in ecological fieldwork. Ecological Solutions and Evidence, 6(1), e70015, 2025. https://doi.org/10.1002/2688-8319.70015

[2] Strava. Strava Features. https://www.strava.com/features (date accessed, 10/11/26)

[3] Nike. Nike Run Club. https://www.nike.com/nrc-app (date accessed, 10/11/26)

[4] AllTrails. AllTrails: Trail Guides & Maps. [https://www.alltrails.com/](https://support.alltrails.com/hc/en-us/sections/360003535812-AllTrails-Plus-features) (date accessed, 10/11/26)


