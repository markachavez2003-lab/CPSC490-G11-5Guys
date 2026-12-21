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

Marathon events require runners and spectators to share timely information about distance, location, and progress. Smartphones provide a broadly accessible platform for collecting GPS data, but many running applications emphasize individual workout history instead of communication during an active race. Spectators may struggle to follow runners across a large course, especially when runners move beyond sight or remain far from their support team. This project addresses that information gap by connecting live runner data with remote spectators through a mobile and web experience. It also treats race-day information as an active resource that can support updates and predictions rather than as a record that is reviewed only after the event.

The project responds to two related problems. First, spectators cannot easily track a runner's location and progress during a marathon, particularly when runners are spread across different parts of the course. Second, existing running applications do not consistently provide a clear communication channel between runners and remote supporters. Friends and family may depend on social media or direct messages, while runners may lack a simple way to share progress at meaningful points. The proposed system therefore uses the runner's phone and device GPS to collect location samples, validates those samples through a position service, and makes the current position and route available to spectators without requiring proprietary tracking hardware.

The proposed application has three measurable goals. For live runner tracking, it will collect the runner's phone position and display the runner's position and route every five seconds. For posts and sharing, it will allow the runner to publish one image and up to 100 characters of text at each mile, with each post appearing on a public web page within ten seconds of upload. For race-time prediction, it will determine the runner's current pace from past and current runs every ten seconds and predict the finish time within five percent of previous race results. Together, these features combine live tracking, race-day milestones, and performance forecasting in one system for runners and remote spectators.

This project matters because commonly available smartphone technology can improve situational awareness and communication during a race. Live location updates can reduce uncertainty for remote supporters, public milestone posts can preserve a runner's progress for a wider audience, and continuously refreshed pace information can help runners make informed decisions. The intended outcomes are a usable mobile and web experience, a supporting repository and application data, and a functional prototype that demonstrates the integrated tracking, posting, and prediction workflow. The system should show that accessible data collection can support race communication without requiring every participant to purchase and maintain specialist equipment.

The remainder of this proposal describes the project's background, problem statements, goals, proposed approach, required resources, and planned activities. It then identifies project outcomes, the implementation timeline, artificial intelligence usage, and references. The sections also connect the measurable objectives to the system architecture and planned implementation, so that a reader can trace each proposed feature from the problem to its acceptance criteria.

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


The main problem we want to solve is that runners and the people following them don't have a simple, free way to stay connected during a race. Most people already carry a smartphone, and its built-in GPS is accurate enough to map a route and log a runner's position [1]. Our app uses the phone's GPS to record the runner's position and route during a race. Each run is also saved, so it can be used later for things such as predicting the runner's finish time in future races. [[task:#9]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/9)

The runner and the people watching them have two different problems. Most live tracking tools that work well cost money. Some need a subscription, and others need a GPS watch from one brand. Official race tracking is only available if the event pays for it. Spectators face a different problem, since most of these tools weren't designed for them. A family member waiting at mile 18 usually only has a phone. They can't easily tell if their runner is ten minutes away or has already passed. Smaller races and training runs often have no tracking at all, which leaves texting the runner as the only option. [[task:#9]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/9)

We're designing our app for the spectator just as much as the runner. The runner will use the phone they already carry, and the spectator will only need a link. Besides their location, the runner will be able to post a photo and a short update at each mile. Spectators will also see an estimated finish time that updates during the race. Features such as live tracking, race posts, and finish time prediction each exist in other products. However, we couldn't find a free tool that puts all three on one page and works for any race. [[task:#9]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/9)

### 1.1 Related Work

Marathon tracking isn't a new idea. There are already several apps that track running routes, distances, and performance with GPS. We looked at five of them, which are Strava, Nike Run Club, AllTrails, Garmin LiveTrack, and RTRT.me. They share a lot of the same tracking features, but each one is built for a different purpose. Seeing where each one falls short for spectators helped us decide what our app should do differently. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

We compared each app on the points that matter most for our three goals, such as how it shares a runner's location, whether spectators need an account or the app itself, what it costs, and whether the runner can share anything besides their location. We expected these apps to be built around tracking, but most of them weren't. Live sharing was usually an extra feature in an app made for something else, like logging workouts or finding trails. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

Strava [2] is a fitness tracking app that lets users record their running routes, distances, pace, and other performance statistics. A big part of Strava is its social features. Users can share completed activities and interact with other users, but those posts are made after an activity instead of during it. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

Strava's live sharing feature is called Beacon. The runner turns it on from the Record tab and picks up to three safety contacts. When they start recording, the app gives them a pre-written text with a link to send to those contacts [5]. Those contacts can open the link in a mobile browser without a Strava account. From there they can see details such as the runner's current location, where they started, where they've been, and their phone's battery level. According to Strava's help page, the location updates about every fifteen seconds depending on cell service [5]. Beacon is primarily a safety feature. Three contacts isn't enough for a larger group of friends and family, and the link doesn't include an estimated arrival time. The runner also has to send a new text with every new recording, and contacts can't see the runner's location once the recording ends [5]. Out of everything we looked at, Beacon is the closest to our live tracking goal. It still doesn't have posts or a predicted finish time. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

Nike Run Club [3] is another running app with GPS tracking and guided training plans. Unlike Strava, it focuses more on helping runners improve through coaching and structured workouts. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

Nike Run Club also has a live location feature. The runner picks contacts to share their run location with, and those contacts get a link that shows the runner's route on a map along with their distance, average pace, and how long they've been running [7]. When the run is over, the runner can send a message letting their contacts know they've finished [7]. Like Beacon, it's mainly a safety feature. Runners can also share a photo of their run to social media with stickers and run data on it, but that's done from the Activity tab after the run instead of during it [8]. The live link shows the runner's current pace, but it doesn't give the people watching a predicted finish time. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

AllTrails [4] is an outdoor navigation app that one of us has used before. It lets users find trails and track their routes with GPS. Unlike Strava and Nike Run Club, AllTrails is focused on mapping routes, and it uses a large collection of trails recorded by its users. Because it relies on GPS, it can still show where you are on a trail without cell data. We plan to let runners save their routes too, but our focus is on people following a runner during a race, which isn't what AllTrails is built for. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

Garmin LiveTrack [9] is Garmin's live tracking feature. The user pairs a compatible Garmin device with the free Garmin Connect phone app and turns on LiveTrack for a timed activity [9]. Friends and family are invited by email or social media. They get a link to a web page that shows the position of the user's phone or device [9]. Viewers can follow the activity's time, distance, speed, and elevation in real time [9]. This is close to what we want for spectators, but it depends on owning a Garmin device. Garmin's description also doesn't mention posts from the runner or a predicted finish time. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

RTRT.me [6] works differently from the other three because the race pays for it, not the runner. It's sold to race organizers and timing companies. Spectators follow along through options such as a web tracker, a leaderboard, and an app with push notifications [6]. Runners are mostly tracked with RFID timing chips that get read when they cross mats on the course. The service also supports GPS for remote races [6]. The chips give accurate split times, but spectators only get an update when the runner crosses a mat. Tracking is also only available if the event director decides to offer it [6]. Because of this, it doesn't help runners in smaller races or on training runs. This is a big part of why our app gets its data from the runner's phone instead of depending on the race. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)


| Existing approach | What it does | Pros | Cons | Why ours differs |
|---|---|---|---|---|
| Strava [2] | Tracks GPS routes, running statistics, and social activities. Beacon shares a live location with up to three contacts. | Strong tracking features, route planning, and community interaction. | Some advanced features require a subscription. Beacon is limited to three contacts and has no estimated arrival time. | Our app allows runners to create posts during a race that supporters can view through a shared webpage link. |
| Nike Run Club [3] | Tracks runs, provides guided workouts, and can share a live run location with chosen contacts. | Free training features, GPS tracking, and coaching. | Live sharing shows pace and duration but no predicted finish time, and runners can't post updates during the run. | Our app focuses on connecting runners with outside viewers through updates posted during a race.|
| AllTrails [4] | Route discovery, GPS navigation, trail information | The ability to be used without cell service using gps | Some navigation features require payment, also less focused on running performance | Our app combines GPS tracking with a webpage where supporters can follow updates from runners during an event. |
| Garmin LiveTrack [9] | Shares a live position and stats from a paired Garmin device through a web link. | Viewers can follow time, distance, speed, and elevation without the Garmin app. | Requires a compatible Garmin device. | Uses only the runner's phone, and adds posts and finish time prediction. |
| RTRT.me [6] | Official race tracking for organizers using timing mats, a web tracker, and an app. | Accurate split times and notifications for spectators. | Only available if the event pays for it; position only known at timing mats. | Designed to work for any race or training run, with position updates every five seconds. |

These apps are all built for running or the outdoors in general, and each one focuses on something different. Our project focuses on letting runners create race specific posts that the people following them can read on a shared web page. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

Our Marathon Tracker project's goal is to address this difference by creating an application that connects runners with their supporters during a race. Runners will be able to record their routes and performance using GPS while also creating posts that provide updates throughout the event. These updates will be accessible to outside viewers through a shared webpage link, allowing friends and family to follow the runner's experience without needing to participate in the race themselves. We also plan to estimate the runner's finish time from their current pace and past runs, and show that estimate on the spectator page as the race goes on. By combining GPS tracking, runner posts, and finish time prediction, our project aims to give runners and their supporters one free place to follow a race. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)


Live location sharing is common, but every product we looked at treats it as a side feature. Strava and Nike Run Club added it for safety. AllTrails is focused on navigation, Garmin LiveTrack needs one of Garmin's own devices, and RTRT.me is built for race organizers. We didn't find any of them that let a runner post a photo and a short message at each mile to a public page. We also didn't find one that shows spectators a predicted finish time during the race. Our app is meant to combine these. The runner will only need their phone, and anyone with the link will be able to follow their position, read their posts, and see an estimated finish time. Spectators won't need to make an account or pay for anything. [[task:#13]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/13)

### 1.2 Problem Statements

**P1: Difficulty tracking runners during marathon events.**

The challenge of tracking a runner throughout a race is one of the biggest pain points for marathon events. Because marathons cover a distance of 26.2 miles, it can be difficult for spectators to keep up with their runner from start to finish. In large marathon events where there may be thousands of participants on the course at once, tracking a runner becomes even harder. Not only can crowds impede movement, but marathons may also shut down streets, preventing spectators from easily traveling from one part of the course to another. If, for example, spectators plan to meet a runner at the tenth mile, a misjudgment of pace could result in them arriving at the meeting point after the runner has already passed. Some marathons may offer a tracking service, but one of the drawbacks of these services is that spectators may only receive updates on the runner's location as they reach a checkpoint. Not knowing a runner's location between checkpoints can be problematic when planning because it may be difficult to estimate how much time spectators have before needing to travel to a new meeting point. These are just a few issues that can diminish the race day experience for runners and their friends and family, particularly when spectators wish to see their runner at multiple locations during the marathon. Having access to accurate and frequently updated runner tracking information can be valuable because it helps spectators make better decisions during race day without having to rely entirely on estimated arrival times. [task:#37](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/37)

**P2: Lack of communication between runners and spectators.**

Another issue with marathon events is the communication barrier between runners and their friends or family during the event. While participating in a marathon, runners concentrate mainly on maintaining their pace, conserving their energy, and finishing the marathon. Sending texts or making phone calls to their family and friends could interrupt their pace and affect their ability to stay focused. Some runners utilize running applications to access running details such as speed, location, or distance covered, but these statistics do not indicate how the runner is feeling or what they are experiencing. For instance, a runner might want to update their friends or family members at home about their marathon progress through messaging apps. Family members may also wish to follow the runner's progress using a tracking app, but without personal updates, they might have to wait until the marathon ends to understand what the runner experienced during the race. Accessing social media or messaging apps while running might not be ideal since runners would need to navigate through these applications during the race. This could interrupt their running pace, making it inconvenient for both runners and the individuals trying to receive updates. Marathons could be even more exciting if runners and their friends and families were better connected and informed throughout the event. Without a convenient way of sharing progress and personal updates, friends and family have limited opportunities to become part of the running experience, especially when they cannot attend the event in person. [task:#37](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/37)

**P3: Difficulty predicting runner pace and finish time.**

Another issue with marathon events is the challenge of accurately estimating a runner's finish time. While it is possible to use a runner's average pace to estimate their marathon finish time, there are numerous variables that can affect their pace throughout the remainder of the event, making predictions based on average pace less reliable. These variables could range from changes in weather or elevation to hydration, stamina, and fatigue. For instance, if a runner is averaging nine minutes per mile and maintains that pace throughout the race, they would finish the marathon in roughly three hours and fifty-six minutes. However, that pace may not be representative of their performance throughout the remaining miles. The runner may not have the endurance to sustain their pace, may change their pace due to changes in elevation such as running up or down a hill, or may need to slow down to remain hydrated. An inability to accurately predict finish times can lead to complications for both runners and spectators. With a prediction based on average pace, runners may not be able to judge whether they will meet their personal goals, while spectators may not be sure when the best time to arrive at the finish line would be. Because predictions based solely on average pace overlook changes in pace between miles, there is potential for more accurate predictions that take these changes into account instead of relying on the assumption that a runner's pace will remain consistent throughout the race.[task:#37](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/37)

Our marathon tracking application has three primary goals to address the problems identified above. The first is to assist spectators by providing them with regular updates on runner locations, making it easier to track a runner throughout the race. The second is to address the communication issue by making it simple for runners to update their loved ones through a shareable web page. The third goal aims to improve finish-time predictions by accounting for variations in a runner's pace throughout the marathon. Together, these goals aim to improve the overall marathon experience for both runners and spectators. [task:#37](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/37)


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

The proposed approach to addressing the issues identified in the previous section is to create a mobile application for runners and a web page for spectators. Runners will use the mobile application to monitor their marathon progress, access details about their running performance, and share updates. Spectators will use the web page to view a runner's location and any updates the runner has shared without having to install a mobile application. Both platforms will be connected through a common Firebase backend, where information collected through the runner's application will be stored and made available to spectators. Having separate platforms for the two types of users addresses their different needs. The mobile application needs to be convenient for runners to use during a race, while the spectator web page should be easily accessible for individuals who want to follow a runner throughout a marathon. The application will also provide a marathon finish-time prediction feature that uses information about the runner's pace to estimate their finish time. By combining these features into a connected system, the proposed approach aims to improve the overall marathon experience by addressing the problems related to runner tracking, communication, and finish-time predictions. [task:#65](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/65)

We propose using the GPS capabilities of a runner's phone to address the first problem of tracking a runner throughout a marathon. The mobile application will obtain the location of a runner during a marathon and upload location data to Firestore, where it will be made available to spectators through a web page. An advantage of this method is that many runners already own a smartphone, so no additional equipment is needed. Another option for obtaining a runner's location is to use a dedicated GPS tracking device. However, this would increase costs and require the runner to carry an additional device during the marathon, which may deter people from using our application if they do not already own such equipment. Another possibility is using timing mats that are usually positioned at designated points along a marathon course. Timing mats only provide updates when runners pass a checkpoint, which does not allow for continuous tracking between checkpoints. This makes it difficult for spectators to receive accurate and frequent location updates. Using smartphone GPS has potential limitations related to battery life, GPS accuracy, and unstable internet connections. However, some of these problems can be partially addressed by choosing an appropriate frequency for data collection and transmission. We have chosen Firestore because it has real-time data synchronization capabilities, which allow location updates to become accessible to spectators as they are received. Using smartphones and Firestore provides a practical solution to the problem of locating runners without needing additional devices or requiring marathon organizers to implement additional hardware. [task:#65](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/65)

To overcome the issue of limited communication between runners and spectators, the proposed approach involves creating a shareable web page that allows spectators to view a runner's location and personal updates during the marathon. Runners will share the link to the web page with their friends and family, who can easily access it through a web browser. One of the most significant benefits of this approach is that spectators do not need to download an application to follow a runner, which could otherwise be an inconvenience. An alternative approach would be to create a unified application for both runners and spectators. However, this would require spectators to install an application that they may only use for a single event. This could also discourage individuals who are less familiar with technology. Having separate platforms allows us to customize each interface depending on the needs of its intended users. The mobile application would provide an interface optimized for runners, while the web page would provide a simple and user-friendly interface for spectators. Additionally, the web page would allow spectators to follow the marathon using various devices, such as computers, tablets, or smartphones. This would allow individuals who cannot physically attend the marathon to remain involved and stay updated throughout the event, making the shareable web page a more accessible and practical option. [task:#65](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/65)

To address the third problem of accurately estimating marathon finish times, our proposed approach is to develop a model that factors in the runner's current pace along with their historical running data, when available, rather than assuming that their pace will remain consistent throughout the race. An alternative approach would be to develop a finish-time prediction model that uses only the runner's average pace. A model using only average pace to make finish-time predictions would be straightforward to implement, as it would require a minimal amount of running data, but would be susceptible to inaccuracies caused by variations in pace between miles. For instance, changes in elevation may affect a runner's speed and cause their pace to vary across different miles, making predictions based on an initial estimate of pace less reliable. Another alternative approach is the development of a more advanced machine learning model that could identify patterns in a runner's performance. Although machine learning could potentially provide more accurate predictions, it would require a sufficient amount of historical running data, additional development time, and more extensive testing. Given the current scope of our project, developing a simpler prediction model provides a more practical starting point. This approach also allows us to evaluate the effectiveness of our initial model before introducing more advanced prediction techniques in the future. Our objective is to update the runner's pace at ten-second intervals and generate finish-time predictions with a margin of error of 5% or less when evaluated against data from previous marathons. [task:#65](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/65)

While the proposed solutions help address the issues discussed, there are various risks to take into consideration during development. One of these risks is GPS accuracy, as the location of a runner can be affected by the presence of nearby structures or a weak GPS signal. Another risk involves battery consumption, as continuously collecting location data from a mobile phone throughout a marathon could cause the phone to run out of battery before the race is finished. These issues could be reduced by filtering inaccurate GPS readings or adjusting the frequency of location data collection. Another risk related to the collection of location data is that internet access could be limited or unavailable, particularly during large marathon events where many users are accessing the same cellular network. In this situation, the mobile application could temporarily store location data and upload it when a connection becomes available. There is also the issue that the race-time prediction feature may be limited by a lack of historical running data, particularly if it is the first time a runner is using our application. A possible approach to this problem would be for our race-time prediction model to initially predict a runner's finish time using their current pace until sufficient historical running data becomes available. [task:#65](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/65)


## 4. Required Environment, Resources, and Planned Activities

Specification Document: [Posts and Shareable Race Page](../docs/specs/posts-and-shareable-page.md)
### Goal 2: Posts and Shareable Web Page Specification

The posts and shareable webpage feature will allow runners to interact with spectators by uploading their own updates throughout their marathon participation.Each individual post will be associated with a specific race and current mile. This allows spectators to know when and where the update was made. Spectators will be able to view these posts through a public webpage without the need for an account or mobile application download. The current scope of the application does not include reposts, likes, direct messaging, or follower fees. These features may be considered in the future.
[task:#73](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/73)

The functional requirements establish how runners will be able to create posts and how spectators can view them. When creating a post runners will be limited to 100 characters of text and a maximum of one photo. If either of the limits are exceeded, the application must display and error message explaining why their submission was invalid. Valid posts will be stored under the corresponding race along with their appropriate mile marker, text, and photo. Firestore is planned to store the post information, while Firebase Cloud Storage will store the corresponding images. When spectators access the shared webpage, only posts that are associated with the selected race should be displayed. Newly uploaded posts must become visible to spectators within ten seconds of a successful upload.
[story:#30](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/30)

The nonfunctional requirements focus on the security and reliability of the posting feature. Runners must be authenticated before uploading posts to prevent unauthorized users from impersonating other runners. Spectators accessing the public webpage will only have permission to view posts and will not be able to modify or delete them. The system must also prevent runners from uploading posts to races that they did not participate in. Additionally, all submitted text must be submitted as plain text rather than executable code to prevent malicious scripts from running on the spectator webpage. The authentication system must ensure that passwords are never stored as readable text in the application database.
[task:#73](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/73)

To determine whether the posting feature meets its requirements, several tests will be conducted. The first test will verify that a valid post is saved with the correct race, identifier, mile marker, text, and an optional photo. Additional tests will attempt to submit posts containing more than 100 characters or more than one photo to ensure that invalid submissions are rejected. The spectator webpage will also be tested to confirm that users can access race updates without having to create an account. To evaluate objective 2.2, the time between a successful post upload and its appearance on the spectator webpage will be measured under normal network conditions. This process must take no longer than ten seconds. Security testing will verify that unauthorized users cannot modify posts and that submitted scripts are displayed as plain text rather than executable code.
[story:#31](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/31) [feature:#74](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/74)

Several considerations remain regarding the implementation of this feature. Once concern is how unstable internet connections during marathon events could affect the time required upload and display posts. Another consideration is how the application should handle unsuccessful image uploads without losing the runners text. The team will also need to determine whether the selected technologies are sufficient for integrating the mobile application with the spectator webpage.These questions will be addressed as development and testing continues.
[task:#73](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/73)

We limited each post to one photo and 100 characters of text. One photo is enough to prove that a picture can be uploaded from the runner's phone and shown to spectators. Our Firebase project is also on a limited school account, and more photos per post would increase our storage usage. 100 characters fits a quick update, like how the runner feels at mile 20, and it's short enough to read quickly on a phone. We can increase the character limit later without changing how posts are stored. Post upload isn't built yet, so these limits are part of the plan for that feature. [[task:#44]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/44) [[feature:#63]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/63)

### Data Model and Flow Diagrams

The Marathon Tracker app has a few key details in terms of the data being stored and how that information will be handled in the system. In terms of the details being saved, we plan to keep track of the runner, runs, location, and posts that they make. Each of these specific details requires us to use different data points to measure it, which leads us to the use of Firebase, which allows us to design a backend database that makes those key details measurable. More specifically, we can use the latitude and longitude as data points that make up a precise location, which could be used as a primary means of determining the runner's location. Next, we use run_id as another data point, which allows spectators to find a specific run. Since that ID will be generated upon the start of the race, outside spectators can use this value to view the run. Next, we will use Post and break it down into text, ID, and image URL to make up the individual posts made by the runner during a run. With this design, we will be able to make sure the core of the app is built to handle tracking, multiple events, and spectator viewership.

The proposed Marathon Tracker App design is documented
in [Data Model and Flow Design](../docs/design/data-model.md). Within this document are diagram figures, which allow the app design to be viewed visually, showing how the data points are interconnected and used to make the app functional.

First, we will go over Figure 1, which shows how GPS data moves from the runner
application through Firebase to the spectator webpage. Moreover, the diagram contains boxes pointing in the direction in which data is passed along through our backend. Here we can see how the Runner App itself is the starting point, where data is collected at the source. After data is collected in the app, the data is moved to Firebase, which is a Google cloud service, allowing us to then use Cloud Firestore as a means of saving that data in a functional database. After the information is saved in the database, that data is relayed to spectators using a webpage, which will display information about the runner's progress for that race. [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47) [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59) [[feature:#69]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/69)

Figure 2 shows the relationships between runners, runs, GPS locations, and posts. More specifically, we created an Entity Relationship (ER) diagram, which functions as follows. First, we have different tables, which contain information on the entity, type, fields, and key. Each table represents a single entity, which has a row for each data point. These tables show how the entities are broken down into the respective parts that make them up. The RUNNER entity, for example, contains fields such as runner_id, name, and email. On the other hand, we can also see the types for those fields, all being strings, which determine what kind of data we are trying to store, being text in this case. Here we can see how, in order to create a single runner, the important data points we chose to differentiate between them consist of a runner ID, their name, and their email. Next, the Key column for this entity contains runner_id as the primary key (PK), which means, in terms of a database structure, the runner ID serves as a unique value in order to differentiate between different users in this table. [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47)

The next entity would be RUN, which is shown to have a connection to the previous entity, RUNNER, with a line showing how they relate to one another. RUN consists of the following fields: runner_id, run_id, start_time, end_time, and distance. Similar to the RUNNER table, we can see the types for each field; however, different types are included, such as float and datetime. Here, these data points are combined to form a single run, which helps to determine when it started and ended, how far the run lasted, and by whom. Moreover, the Key column contains run_id as the PK, with runner_id pointing back to the runner as a foreign key. [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47)

The next entity would be LOCATION, which visually branches off from the RUN entity in parallel to the POST entity. Here we can see that LOCATION contains the following fields: string location_id PK, string run_id FK, float latitude, float longitude, and datetime recorded_at. These fields combine to allow the application to collect the necessary details for the user's location, which would be used to track the user and display that information to spectators. [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47) [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59)

Lastly, the POST entity contains the following fields: string post_id PK, string run_id FK, string text, string image_url, and datetime created_at. Here, these fields combine in order to store the parts of a post that would be created by the user and displayed to the viewers. Information such as the image and text are the most important data points that make up the POST entity. On the other hand, fields such as post_id and run_id help with the way we organize these posts in relation to the runner and their runs. [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47) [[feature:#63]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/63)

The relationship between these entities is determined by the lines, symbols, and labels for each connection. Here we can see that the RUNNER has the || symbol, meaning exactly one. Furthermore, the label "completes" is written on the connection between RUNNER and RUN, which would mean that the RUNNER can complete multiple RUNs. Next, we can see a similar structure for the LOCATION entity connected with the RUN entity. Here the diagram shows how each LOCATION relates to only one run. On the other hand, the POST connected to the RUN entity contains a connection to one run. This diagram is essentially saying that each runner can have multiple runs, and from those runs, we are able to have multiple locations and posts per run. [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47)

Figure 3 shows how runners and spectators navigate
their respective application screens. Moreover, we can see how there are two separate diagrams side by side. Starting from the left-hand side, we can see that the runner opens the app; from there, they would have to log in to access the home screen. Next, the user would have to start the run, which leads to the live tracking screen. Next is a circular path regarding posts, where they are first created and then submitted. On the right-hand side, we can see the diagram that depicts the spectator side of the equation. First, the spectator opens a link, which then leads to a spectator webpage. From here, we reach a junction that shows how the viewer can view the runner or the posts, as those boxes branch off from the spectator webpage. This means that from that webpage, the viewer would have access to the relevant information from one place. [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47)

When it comes to the design decisions we made, we came up with a few possibilities. The first was where data would be sent from the phone. The phone writes to Firestore using addDoc. This design choice was built instead of validating updates using a position service, as in the original plan, in order to test the functionality of the project. Next, we chose to have a new document over an overwrite every 5 seconds, using addDoc to preserve data. Next, we decided how data is grouped, as all samples go in one collection under locations, with the use of the run_id to filter between different runs. This was chosen over a sub-collection per run in order to follow our orignal ER diagram menitoned above. [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59) [[feature:#69]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/69)

### Required Environment and Resources

**Frontend: Mobile App/ Spectator webpage**


Developing separate native applications for Android and iOS would require the team to maintain two separate codebases using different programming languages. By using React Native, the team can reduce development time and maintain a consistent application across both operating systems. Expo also provides the ability to test the application on physical devices through Expo Go without requiring a complete native build. Considering the limited development time available, these tools allow the team to dedicate more time to implementing and testing the application's main features.
[task:#72](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/72)

An alternative approach would be to implement GPS tracking separately for each mobile operating system. However, this would increase the complexity of development and require additional testing. Expo Location provides an existing solution for requesting location permissions and collecting geographic coordinates. This supports Objective 1.1, which requires the runner's location to be updated every five seconds. The team must also consider the relationship between the frequency of location updates and battery consumption, since runners may use the application for several hours during a marathon.
The team plans to use React Native Maps or Mapbox to display runners' live locations and routes during a marathon. This will allow spectators to view a runner's live location and follow their progress throughout the race. Both mapping tools work with React Native, making them possible options for map integration into the mobile application.
[task:#72](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/72)

The team plans to use Firebase to connect the runner mobile application to the backend. Firebase will allow the application to store information such as race details, runner posts, and GPS location data. The information will then be used to update the spectator webpage so that spectators can follow a runner's progress in real time throughout the marathon. An alternative to Firebase would be developing a custom backend with a separate server and database. However, this would require the team to spend additional time developing API's and managing server infrastructure. Firebase reduces this workload by providing database, authentication, and storage services within a single platform. Firestore's real-time synchronization capabilities also support the project's objectives of updating the runner's location every five seconds and displaying new posts within ten seconds. This allows the team to dedicate more time to developing and testing the application's main features. 
[task:#72](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/72)

The decision to develop a spectator webpage instead of a separate mobile application was made to improve accessibility for spectators. Friends and family members may only need to follow a runner during a single marathon, making the requirement to download another application inconvenient. React provides a component-based structure that allows individual parts of the webpage to update when new information becomes available without requiring spectators to manually refresh the page. Firebase Hosting provides a way to deploy the webpage and make it accessible through a shared URL.
[task:#72](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/72)

**Backend: Firebase**
The team plans to use Firebase Authentication to manage runner accounts and allow users to securely sign into their accounts. Firebase Authentication works with the other Firebase services selected for the project. This makes it easier to manage user accounts and race information.Developing an entire custom authentication system would require the team to implement password management, account verification, and security measures completely independently. Using Firebase Authentication reduces this complexity by using this existing authentication service. In addition, it allows the team to associate each runner with a unique user identifier, which can be used to determine ownership of races and posts. This is imperative to completing Goal 2 because spectators should only have permission to view posts, while authenticated runners should be able to manage their personal race updates.
[task:#72](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/72)

Python was implemented into the codebase for its readability and the availability of libraries for mathematical calculations and data analysis. Using Python allows the team to develop and test prediction algorithms independently of the mobile application. This makes it easier to find bugs and evaluate the accuracy of "finish time" prediction before integrating the feature into application. Python also provides a good baseline for implementing more advanced prediction models in the future.
[task:#72](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/72)


**Database**
The team plans to use Firebase Firestore as the main database for the marathon tracking application. Firestore will store information such as runner data, race details, GPS locations, and posts. Since Firestore is related to Firebase it becomes easier to connect the database with the mobile application and spectator webpage.

The team plans to use Firebase Cloud Storage to store photos uploaded by runners during their marathons. This will allow runners to attach images to their race updates and make them available to spectators. Firebase Cloud Storage also works natively with other Firebase services used in the application.

**Development**
Visual Studio Code was selected because it supports multiple programming languages and frameworks used throughout the project, allowing team members to collaborate within a shared development environment. GitHub allows team members to develop individual features through separate branches without interfering with each other's work. The use of pull requests and automated testing allows the team to easily identify potential issues before merging changes. Android Studio provides an emulator that allows developers to test the mobile application without needing a physical Android device. Google Colab allows the team to develop Python algorithms without having to install additional software.
[task:#72](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/72)


For the tech stack diagram, see [Tech Stack Diagram](../docs/design/techstack_diagram.png).
Finishes [[task:#48]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/48)

![Tech stack diagram for the Marathon Tracker App.](../docs/design/techstack_diagram.png)

### Goal 1 specification summary

The live runner tracking feature is the first of the project's three goals.
It covers the collection, storage, and display of a runner's position during
an active race. The feature starts when the runner activates tracking on the
phone, continues to collect GPS samples while the race is in progress, and
makes the current position and route available to a spectator interface.
The feature is intentionally limited to live tracking. It does not include
account authentication, race-post uploads, finish-time prediction, or mile
markers, although those features are planned as separate goals. This boundary
keeps the tracking specification connected to Objectives 1.1 and 1.2 and
prevents the team from treating unrelated behavior as an acceptance condition
for Goal 1.

The functional requirements begin with a runner-controlled start and stop
action. The runner must be able to press a button that starts tracking and
press that same control again to stop it. Starting tracking requires the
phone's foreground location permission and an active run identifier. The
tracking process obtains a high-accuracy position, writes the coordinates to
the Firestore `locations` collection, and repeats the write every five
seconds. Each stored location includes the run identifier, latitude,
longitude, and recorded timestamp. The run identifier separates one runner's
samples from another runner's samples, which is necessary because the
spectator view can then query only the selected run.

The location record should be treated as a small data contract rather than
as an arbitrary object. The runner identifier identifies the event and
separates one participant's route from every other participant's route.
Latitude and longitude define the geographic position, while the timestamp
defines the order of samples and allows the interface to identify the newest
position. A recorded-at value should be generated by the phone's location
provider and preserved when the record is written. The system should not
derive route order from Firestore document identifiers because those IDs do
not encode time. The current prototype validates the coordinate ranges and
timestamp before adding a location to the map. This validation protects the
visualization from malformed documents, but the production service should
also validate the fields before they are written.

The tracking flow also needs a clear state lifecycle. A run begins when
tracking starts, remains active while the timer is running, and ends when the
runner presses stop or when the application detects an unrecoverable error.
The UI should distinguish these states because a stopped run should not be
represented as a live run. The runner app should also prevent duplicate
timers when the start control is pressed more than once. The current tracker
object keeps one timer per run and returns the tracking state, which provides
a simple basis for that behavior. A production implementation should persist
the run state so that the app can recover after a process restart or a phone
reboot.

The system must make the latest position visible to spectators. A spectator
chooses a run identifier and requests the location documents associated with
that identifier. The interface sorts the valid documents by timestamp and
uses the newest coordinate as the current marker. The same ordered coordinate
sequence becomes the route displayed on the map. The spectator interface
refreshes the query every five seconds, which supports the objective to
display the runner and route with constant live updates. If tracking is
stopped, no additional samples should be written; the last recorded position
can remain visible because it is useful historical state, but it must not be
presented as a new live update.

The non-functional requirements address timing, location quality, battery
use, privacy, and failure behavior. A location update should be available to
the spectator view within five seconds under normal network conditions.
Because the phone may move several meters during a race, the system should
request a high-accuracy location rather than a coarse sample. However,
accuracy cannot be guaranteed in tunnels, dense buildings, or areas with weak
GPS reception. The specification therefore needs a defined accuracy threshold
and a policy for rejecting implausible coordinates. The team also needs to
decide whether foreground-only tracking is sufficient or whether background
tracking is required for a runner who leaves the app open. Background tracking
can improve continuity, but it may increase battery use and requires
additional operating-system permissions.

The current acceptance criteria provide three observable checks. First, a
runner can start and stop tracking through the interface. Second, the
spectator can see the runner's current position. Third, the runner and
spectator maps are updated every five seconds and include both the route and
the current position. The merged prototype implementation supports the first
two checks through a start/stop control and a spectator screen. It also uses a
five-second poll interval and a timestamp-ordered route. Automated tests verify
the route and newest-marker calculation, confirm that the poll occurs at five
seconds, and confirm that polling stops when the spectator screen unmounts.
The tests do not replace a real-phone check, because GPS accuracy, permission
dialogs, battery consumption, and network interruptions can differ between a
test environment and a physical device.

Several open questions remain. The team must define the acceptable GPS
accuracy for a marathon and decide how to handle a location sample whose
accuracy is unknown or too poor to display. It must also define the behavior
when the network is unavailable: whether the app queues samples locally,
shows a stale-position warning, or simply reports a connection error.
Background tracking, battery drain, and the interaction between a five-second
interval and a multi-hour race require further measurement. Privacy also needs
an explicit design. The current prototype uses a run identifier to query a
single run, but a shareable link should not expose unrelated runners or allow
a spectator to edit location data. These questions are unresolved because the
project has not yet selected a full authentication and authorization model.
They should be answered before the tracking feature is considered complete,
rather than being left as implementation details discovered during the final
test phase.

### Design: architecture, context, and sequence

The live tracking design uses the runner's phone and device GPS as its input,
a position service to validate and distribute updates, and a position store to
retain the latest position and route samples for spectator applications.
The three figures show complementary views of the same system. Figure 1
shows the major components and the flow of data between them. Figure 2 places
those components inside a system boundary and identifies the external actors.
Figure 3 shows one five-second update loop in the order in which the
components interact. Together, the figures explain both the static structure
and the dynamic behavior of live tracking.

Figure 1 presents the high-level architecture. The device GPS is a provider
outside the application. It supplies latitude, longitude, timestamp, and
accuracy to the runner mobile app. The runner app is responsible for collecting
the sample, attaching the run identifier, and sending an authenticated update.
The position service receives that update and performs the validation that
should occur before data reaches a spectator. Validation should confirm that
the run exists, the sender is authorized for that run, the timestamp is
reasonable, and the coordinates fall within valid geographic ranges. The
service then writes the latest position and appends the route sample to the
position store. The store preserves the current position and route history
needed for a spectator to reconstruct the runner's movement. The position
service also distributes the updated state to the spectator client, which
renders the current marker and route. This separation keeps the phone's GPS
collection independent from the system's validation and storage behavior.

Figure 2 shows the system context and the boundary of responsibility. The
runner is an external actor who starts and stops tracking and provides the
identity of the run. The device GPS provider is another external actor that
produces location samples through the phone's operating-system location API.
The spectator is a third actor who selects a run and asks to view its progress.
Inside the boundary are the runner and spectator applications, the position
service, and the position store. The runner app receives GPS samples and sends
authenticated updates. The spectator app requests the current position and
route and displays that data. The position service and store form the shared
backend behavior that both applications depend on. The boundary is important
because it prevents the runner and spectator interfaces from being treated as
one monolithic application. They have different users, permissions, and
presentation needs, even though they share the same live position data.

Figure 3 details one update loop. While tracking is active, the runner app
requests a location sample from the device GPS. The GPS provider returns
latitude, longitude, timestamp, and accuracy. The runner app sends those
fields with the run identifier and authentication information to the position
service. The service validates the runner and the sample before writing the
latest position and appending the route sample. The position store confirms
the write, and the service acknowledges the accepted update to the runner app.
The service then publishes the updated position and route to the spectator
client. The spectator refreshes its displayed marker and route. The loop
repeats every five seconds. The sequence also shows a stop action: the runner
app sends a stop-tracking request, and the service returns a confirmation.
The stop action is important because the application must not continue writing
location data after the runner has ended tracking.

The design makes several key decisions. The spectator prototype uses polling
instead of a Firestore real-time listener. It immediately performs a query,
waits five seconds, and performs another query. Polling is simpler to test,
gives the interface a predictable refresh interval, and allows the request to
be skipped if a previous query is still in progress. A real-time listener
would reduce network latency and avoid repeated queries, but it would add
subscription lifecycle and error-handling behavior that is not necessary for
the current prototype. The team may revisit listeners if the production
system needs lower latency or if polling creates excessive Firestore reads.

The prototype also uses `react-native-maps` rather than Mapbox. On Android,
the package uses Google Maps; on iOS, it uses Apple Maps. This choice keeps
the application within the React Native ecosystem and avoids a separate
Mapbox account, API key, and rendering integration. Mapbox offers a consistent
cross-platform map style and more control over custom map design, but those
benefits are not required for the current acceptance criteria. The team would
need to reconsider Mapbox if the production interface requires custom tiles,
offline maps, or a map appearance that the platform providers cannot supply.
The current choice also reduces the number of secrets that must be managed in
the prototype.

Firestore is the selected data store because it already provides the database
and client integration used by the prototype. A custom backend with its own
server and database would offer more control over validation and query
behavior, but it would require additional API design, infrastructure, and
deployment work. Firestore is a reasonable trade-off for the proposal stage,
where the priority is to prove that GPS samples can move from the phone to a
spectator view. The architectural document intentionally leaves some backend
details abstract, so the chosen service should not be mistaken for a complete
production design.

Several parts of the system are not designed yet. The proposal does not define
a complete authentication and authorization model for runner updates or
spectator reads. It does not define the exact location accuracy threshold,
the handling of out-of-order samples, or the behavior of a disconnected phone.
The current architecture also does not specify whether route samples are
stored in one collection or in a separate route history, nor does it define
the retention policy for old races. The current prototype stores a run
identifier and location fields in Firestore, but it has not yet implemented
the public shareable page described in Goal 2. These gaps should be resolved
through the next specification and test cycles rather than hidden by the
architecture diagrams.

| Source | Flow | Destination |
|---|---|---|
| Device GPS / location service | Location samples | Runner mobile app |
| Runner mobile app | Position update every 5 seconds | Position service |
| Position service | Save current position and route samples | Position and route store |
| Position service | Live position and route | Spectator client |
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

| External actor or provider | Sends to the tracking system | Receives from the tracking system |
|---|---|---|
| Runner | Starts tracking; provides authenticated position updates | Tracking status |
| Spectator | Requests runner progress | Current position and route |
| Device GPS / location service | Location samples to the runner application | — |


*Figure 2 — System context for live runner tracking. The runner, spectator,
and device GPS provider are external to the position tracking system.*

| Step | Sender | Message or action | Receiver |
|---|---|---|---|
| 1 | Runner app | Request a location sample | Device GPS |
| 2 | Device GPS | Return latitude, longitude, timestamp, and accuracy | Runner app |
| 3 | Runner app | Send authenticated position update | Position service |
| 4 | Position service | Save position and append route sample | Position store |
| 5 | Position store | Confirm position saved | Position service |
| 6 | Position service | Publish updated position and route | Spectator client |
| 7 | Spectator client | Refresh displayed position | Spectator client |

The sequence repeats every five seconds while tracking is active.


*Figure 3 — Live position update sequence. The runner phone supplies GPS
samples, the position service stores and distributes them, and the spectator
client refreshes its view while tracking remains active.*

The complete architecture, separately captioned context and sequence diagrams,
and planned component responsibilities are authoritative in
[`docs/design/architecture.md`](../docs/design/architecture.md).

### Implementation: spectator view and route map

The spectator view is a React Native screen that lets a person follow one
runner by entering the runner's run identifier. The merged prototype PR #110
added the screen to the Expo application and created a navigation path from
the runner screen to the spectator screen. The runner screen displays the
current run identifier after tracking starts. A spectator can copy that
identifier, open the spectator view, enter the identifier, and press **Watch**.
The prototype therefore demonstrates a simple handoff from runner to
spectator, but it is not yet the public shareable webpage described by Goal 2.
The current screen is an in-app view rather than a separate web page that can
be opened by a URL.

The spectator screen reads location documents from the Firestore `locations`
collection. It constructs a query with `run_id == selectedRunId`, which
prevents the screen from loading every location in the database. The query
returns a snapshot of documents, and the loading function validates each
document before using it. A location is accepted only when latitude and
longitude are numeric and within valid coordinate ranges and when its
`recorded_at` value can be converted to a valid timestamp. Invalid records are
ignored instead of being allowed to corrupt the map. The valid locations are
sorted from oldest to newest by timestamp, so the route is drawn in the order
in which the runner moved.

The screen performs the query immediately when a run identifier is selected.
It then polls every five seconds, as required by Objective 1.2. The polling
function prevents a second request from starting while a previous request is
still in progress. This avoids overlapping reads when a network request takes
longer than five seconds. The function also has an active flag and a cleanup
operation that clears the timer when the component unmounts. The cleanup
prevents a detached screen from continuing to query Firestore. If the request
fails, the interface displays an error message. If the request succeeds but
there are no valid locations, it reports that no position has been recorded
for that runner.

The map is rendered with `react-native-maps`. The component computes a map
region from the route coordinates and sets the region's center and span so
that the available points remain visible. It places a `Marker` at the newest
coordinate and displays the latitude and longitude as text below the map.
The marker description includes the time of the newest location. This design
uses the newest timestamp, not the order of documents in Firestore, to choose
the current position. The map state is derived from the sorted locations, so
the current marker and route remain consistent with the same list of samples.
The prototype uses the platform map provider: Google Maps on Android and Apple
Maps on iOS. A release build may require additional Google Maps configuration,
which should be verified on a physical Android device.

The route is drawn with a `Polyline` when at least two valid coordinates are
available. The polyline uses the complete ordered route rather than a straight
line between the first and newest location. The merged spectator implementation
already contains this route-line behavior, although issue #71 remains open and
should be reviewed before its acceptance criteria are considered complete.
The current route is a visual sequence of recorded points. It does not perform
map matching, smooth the line, or infer the exact road traveled. Those
functions would require a separate routing or snapping service and are outside
the current prototype scope.

The prototype does not yet provide the public shareable link and privacy
model described in the Goal 1 specification. A spectator currently needs the
runner's run identifier and access to the app's spectator screen. That is
adequate for a controlled demo, but it does not prove that a URL can be shared
with a selected audience. The production design should generate a link that
identifies one run, keep the location collection private from unrelated
spectators, and prevent spectators from modifying location data. The team also
needs to decide whether a link expires, whether it can be revoked, and whether
the runner can choose between public and private sharing. Those decisions
require authentication and authorization rules that are not yet implemented.

The automated test for the spectator view checks the data flow against the
most important parts of Objective 1.2. One test supplies two Firestore
documents with different timestamps and verifies that the loader trims the
run identifier, queries `run_id`, sorts the documents by timestamp, creates
the route in chronological order, and uses the newest point for the marker.
The test also verifies that the map region is centered around the route. A
second test uses fake timers to confirm that the first query occurs immediately,
that no additional query occurs before five seconds, that a query occurs at
the five-second boundary, and that polling stops after cleanup. These tests
demonstrate the intended refresh behavior without requiring a live Firebase
project.

The tests do not prove every acceptance criterion. A real phone check is still
needed to verify location permission, GPS accuracy, network reliability,
battery use, and map rendering in the target operating system. The repository
also does not currently contain a screenshot of the spectator screen. One or
two screenshots should be captured during the next physical-device demo:
one showing the runner identifier and a location marker, and one showing the
route line with several points. Those images will provide evidence of the
interface that unit tests cannot show.

The current implementation also illustrates how the prototype handles state
and user feedback. The spectator component keeps separate state for the
entered run identifier, the selected run identifier, the loaded locations,
loading status, error text, and the most recent refresh time. It clears
previous locations when a new run is selected, which prevents the screen from
showing the old runner's route while the new query is loading. The component
also distinguishes an empty result from a failed request. An empty result
means that the selected run has no valid location documents. A failed request
means that the client could not complete the Firestore query. These two cases
require different messages and should not be combined into one generic
failure state.

The implementation is deliberately limited in its privacy and deployment
behavior. The spectator screen receives the run identifier from the runner
screen or from user input. It does not verify that the spectator is allowed
to view that run, and the Firestore rules are not described by the current
prototype. The public interface therefore should not be considered secure
until the team defines which reads are allowed, whether the run identifier is
unguessable, and how a runner revokes access. The prototype's run identifier
is also a convenience for the demo rather than a complete sharing token.
The production page would need a stable, shareable link that can identify one
run without exposing the entire database.

The current code also has deployment limitations that a proposal should
state clearly. `react-native-maps` is a native package, so its behavior can
differ across Expo development, Android emulators, iOS simulators, and
physical devices. The map may require a platform-specific API key or build
configuration for a release. Firestore credentials must also be provided
through the environment and must not be committed. The prototype README
describes the environment setup, but the team should repeat the setup on a
second laptop and verify the public link and map behavior on both Android and
iOS before claiming full portability.

### Specification and design documents

**Every specification and design document the team writes is listed here**
with the objective it serves. This section is the index of the project's
technical detail: §3 holds the argument, §4 holds the documents that make it
buildable. CI gate G9 fails if a documecode proposal/proposal.mdnt exists in `docs/specs/` or
`docs/design/` that this section does not link.

| Document | Kind | Covers | Issues |
|---|---|---|---|
| 〈docs/specs/account-management.md〉 | specification | 〈account management requirements〉 | 〈#n, #n〉 |
| [`docs/design/architecture.md`](../docs/design/architecture.md) | design | system architecture, context, and live position update sequence | #46, parent #29 |
| [Data Model and Flow Design](../docs/design/data-model.md) | design | GPS data flow, runner data model, and screen navigation | [[task:#47]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/47) |
| [Live Runner Tracking](../docs/specs/live-runner-tracking.md) | specification | Requirements for tracking runner| [[task:#43]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/43) |
| [Race Time Prediction](../docs/specs/race-time-prediction.md) | specification | Goal 3: Race time prediction, Objectives 3.1 and 3.2 | [[task:#45]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/45) |
| [Posts and Shareable Page](../docs/specs/posts-and-shareable-page.md) | specification | Runners are able to upload posts to public webpage for their race | [[task:#44]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/44) |

**Goal 3: Race Time Prediction.**

The race-time prediction feature will offer an estimated marathon finish time based on the runner's pace and distance completed. Using information such as current pace, distance covered, and historical running data when available, an estimated finish time will be provided to the runner. The finish-time prediction can be adjusted to reflect changes in the runner's pace throughout a marathon. This feature could help runners determine whether they are on pace to meet their marathon time goals while also providing useful information to spectators. The current scope of the race-time prediction feature does not include advanced personalized prediction models, training advice, or machine learning components. The feature is not intended to guarantee an exact finish time due to the unpredictable circumstances that can occur during a marathon. Instead, its purpose is to provide a useful estimate based on the available running data. [task:#45](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/45) [task:#66](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/66)

The functional requirements describe the necessary functions for providing an estimated finish time to marathon runners. The prediction feature must calculate an estimated marathon finish time based on the runner's current pace and distance completed. As the runner progresses through the marathon, the system will update the estimated finish time based on changes in their pace. For example, if the runner slows down during the second half of the marathon, the prediction feature should provide an updated finish time reflecting the slower pace instead of relying on the runner's earlier performance. When available, the race-time prediction feature should incorporate historical running data to potentially improve the accuracy of its predictions. However, runners without historical running data should still be able to receive an estimated finish time based on their current performance. Lastly, the race-time prediction feature should present the estimated finish time in a user-friendly manner that is easy to understand and suitable for use during the marathon. [task:#45](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/45) [task:#66](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/66)

The nonfunctional requirements of the race-time prediction feature focus on its accuracy, reliability, and performance. The application should calculate an updated pace every ten seconds to account for changes in the runner's performance throughout the marathon. Accuracy is an important characteristic of this feature, and the nonfunctional requirements specify that the estimated finish time, when compared against data from previous marathons, should have a margin of error of 5% or less. Additionally, the prediction feature should be capable of handling missing or incorrect data without impairing the functionality of the system. For example, if there is an interruption in GPS data collection, the feature should avoid generating misleading finish-time predictions based on incomplete or inaccurate data. Finally, the feature should be computationally efficient, ensuring that the prediction calculations do not interfere with other functions of the mobile application. [task:#45](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/45) [task:#66](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/66)

The acceptance criteria of the race-time prediction feature will determine whether the feature meets its established requirements. The application must calculate, update, and display the runner's current pace at ten-second intervals. Based on the runner's pace and distance completed, an estimated marathon finish time will be generated. As the runner's pace changes during the marathon, the estimated finish time should update automatically. The finish-time predictions calculated by the model should be compared against actual finish times from previous marathons, with the difference between the predicted and actual finish times not exceeding 5% of the actual finish time. Testing should also cover situations where running data is unavailable or corrupted. In these situations, the application should handle the missing or invalid data without crashing. Simulated running data was used during the initial development of the model to verify the calculations performed by the prediction model and identify potential problems. The initial testing results suggest that the model's predictions fall within the desired margin of error for the simulated scenarios. However, more thorough testing using actual marathon results will be required to determine the effectiveness of the model and whether it meets the established accuracy requirement for the project. [task:#45](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/45) [task:#66](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/66)

The race-time prediction feature has several outstanding questions regarding its development and implementation. One of the main questions is where the team will obtain historical running data to test the prediction model. How many previous runs will be required to produce a sufficiently accurate prediction, and will using data from several previous runs improve prediction accuracy? Another question is how the application will behave when a user does not have historical running data and how accurate the prediction might be when relying solely on data from their current run. Additionally, how will the prediction model respond if the application temporarily stops receiving GPS location data during a marathon? Finally, we must determine how the Python-based prediction model will be integrated into the mobile application. Addressing these questions will help guide the remaining development and testing of the race-time prediction feature. The full requirements and acceptance criteria can be found in the [Race Time Prediction Specification](../docs/specs/race-time-prediction.md). [task:#45](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/45) [task:#66](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/66)


〈The scaffold ships `docs/specs/example-spec.md` and
`docs/design/example-design.md` as worked examples — read them, then delete
them once you have your own, and list yours here.〉


## Prototype Implementation — Firebase, GPS Tracking, and Spectator View

**Firebase set-up / testing**
We will create the firebase enviorment through firebase console.

### Firebase Setup and Testing

Our prototype uses Firebase Firestore to store and retrieve runner data. To set it up, we created a Firebase account and a new Firebase project for the prototype.

Through the project's console, you can add different datasets, since our database uses firebase firestore, you navigate to Database and Storage within the console and add a new database "Firestore".

Once the project is created, Firebase gives us the configuration values that go in the .env file to connect to the Firestore database. We copied these values and sent them to everyone in the group.

#### 1. Install dependencies (If not already done above)

From the prototype/ folder:

```bash
npm ci
```
#### 2. Configure Firebase

Copy .env.example into a new .env file and enter the Firebase configuration values provided by the team. Do not commit .env.

#### Firebase smoke testing
Next we want to test if the firestore database can properly connect to our project's prototype. We created a prototype_status collection in Firestore with a connection document that has a Boolean field called ok set to true. Then we wrote a test that imports our Firebase connection from the prototype and reads that value. If it can read the value, the connection works and the smoke test passes.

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

These setup steps were written as part of connecting the prototype to Firebase. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61)

#### Why Firebase and How the Connection Works

We picked Firebase because it offers the backend services we need in one project, such as a real time database, file storage, user accounts, and hosting. Its JavaScript library also runs inside our React Native app without anything extra. Right now the prototype only uses the database. We plan to use storage for post photos and accounts for runner sign in later. All three of our goals depend on data moving from the runner's phone to the people watching, so the backend had to come first. Connecting the prototype to Firebase was one of the first prototype tasks we finished in Sprint 3. GPS recording, the spectator view, and posts all needed a database before anyone could start on them. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61)

The connection lives in one shared file, prototype/firebase/client.js. It reads the six Firebase configuration values from environment variables and starts Firebase with them. It then exports a Firestore handle called db that the rest of the prototype imports. The GPS tracker in runner-app/tracking.js and the spectator view both use this handle. Because of this, the runner's phone writes positions to the same database the spectator screen reads from. The file also checks if Firebase is already running before starting it again. Without that check, Expo's reload during development would try to start Firebase a second time and throw an error. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59) [[feature:#69]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/69)

Each teammate keeps the configuration values in their own .env file. The repository only has a .env.example file with the variable names and placeholder values, and each teammate copies it to .env and fills in the real values. We shared the real values through our team group chat, so nobody had to create their own Firebase project. The variable names, such as EXPO_PUBLIC_FIREBASE_PROJECT_ID, were already listed in the .env.example file from our Expo prototype skeleton. They all start with EXPO_PUBLIC_ because Expo only lets the app read environment variables with that prefix. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[task:#49]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/49)

We also considered two other options. Firebase's older Realtime Database sends live updates too, but it stores everything as one large JSON tree. Cloud Firestore's collections and documents match the runner, run, location, and post tables in our data model better. It can also return all the locations for one run without us restructuring the data. The other option was building our own backend with a Node.js server and a PostgreSQL database. That would give us full control, but we would have to host the server, secure user accounts ourselves, and build live updates from scratch. With five people and one semester to build a prototype, we chose to spend that time on our goals instead. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[task:#48]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/48)

#### Problems During Setup and How We Fixed Them

Our first .env file didn't work. The Firebase console gives you the configuration as JavaScript code. We matched the values to the EXPO_PUBLIC_ names from .env.example, but the file still had parts of that code in it, such as the const firebaseConfig = { line, quotes around every value, and a comma at the end of each line. A .env file isn't JavaScript. Node's --env-file option, which the smoke test uses, reads everything after the equals sign as the value. The quotes and commas ended up inside the project ID and API key, and the connection failed. We rewrote the file as plain KEY=value lines, which is the format .env.example shows now. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61)

The configuration from the console also included a measurementId, which is only used for Google Analytics. Our prototype doesn't use Analytics, so we commented it out. We also moved the connection file from prototype/src/firebase/client.js to prototype/firebase/client.js. This happened when we added folders for the other parts of the prototype, and it keeps the file next to them. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61)

The first version of the smoke test made its own Firebase connection with only three of the configuration values. It didn't import client.js. The test passed, but it wasn't testing the connection the app actually uses, so a mistake in client.js would never show up. We changed the test to import the same db handle from client.js. Now a passing test means the app's real connection works. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[task:#62]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/62)

We first committed the .env file with the real configuration values in it, including the Firebase API key. A Firebase web API key is meant to be public facing. It identifies our Firebase project to the app, and access to our data is controlled by Firestore's security rules instead of by keeping the key hidden. However, our course's automated repository checks wouldn't pass with the key in the repository, even though it was a public key. To get the checks to pass, we replaced the key with a placeholder and added .env to .gitignore. We also changed .env.example back to only listing variable names with placeholder values. The real values were then shared with each teammate directly instead of through the repository. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61)

#### How the Smoke Test Works and What It Showed

A smoke test is a quick check that the most basic part of a system works before anyone builds on top of it. Ours is prototype/firestore-smoke-test.mjs. It imports the shared db handle and reads the prototype_status/connection document. It then checks that the document exists and that its ok field is true. If it is, the test prints a pass message. If the document is missing or the connection fails, it prints the error and exits with a failure code. Since the test goes through client.js and the .env file, one run checks the configuration, the network connection, and the database's read rules. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[task:#62]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/62)

The smoke test passed against our Firestore database. The rest of the team then built the GPS tracker and the spectator view on that connection. The test only checks reading, though. A write could still be blocked by Firestore's security rules while the smoke test passes. We plan to add a second check that writes a test document and then deletes it, so both reading and writing are covered before a demo. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59)

### Prototype Documentation and Proposal Export

By Sprint 4, prototype/README.md was out of date. It still described the empty starter project from Sprint 2. It said no features were built and no automated tests existed. We updated it to describe the prototype as it is now. It's a React Native and Expo app that stores data in Firebase Firestore and uses Python for pace and finish time prediction. Its Current status section has a table that lists each working piece with the file it lives in and the issue it came from. This lets anyone reading it trace a feature back to where it was planned. [[task:#90]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/90)

We replaced the note about missing tests with the actual commands. The README shows how to run the JavaScript tests with npm test and the Python tests with pytest. It also shows how to run the pace calculation on sample GPS points, which should print an average pace of 10.01 minutes per mile. Our CI runs these same tests on every pull request, so what a teammate runs locally matches what GitHub checks. We ran each command before merging to make sure they worked as written. [[task:#90]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/90) [[task:#64]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/64)

The course requires this proposal to be submitted in the course Word template. We write it in Markdown in the repository so everyone can edit it through pull requests. Copying it into Word by hand each time would be slow and easy to get wrong. To avoid that, we added two files from our professor's course repository to the proposal folder. reference.docx is the course Word template with its formatting saved as styles. to-word.lua is a filter that tells pandoc how to fit our Markdown into that template. With both in place, one pandoc command turns proposal.md into a Word file with the cover page and numbered headings. It also moves our issue references into the Appendix. [[task:#23]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/23)

When we ran the conversion, the three architecture diagrams in §4 didn't come out right. They're written in Mermaid, a text based diagram language that GitHub displays as pictures. Pandoc and Word can't draw Mermaid. In the Word file, each diagram showed up as raw code, with lines like flowchart TB and the arrows typed out as text. The captions still came through, but they described pictures that weren't there. We plan to export each diagram as a PNG and put the image in the proposal. The Mermaid source will stay in docs/design so the diagrams can still be edited. [[task:#23]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/23) [[task:#46]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/46)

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

### Pace and Finish-Time Implementation

In its initial version, the race-time prediction feature was developed as a standalone Python module for calculating a runner's average pace using recorded GPS data. Located in prediction/pace.py, the module receives a sequence of GPS points, each containing latitude, longitude, and timestamp information. To determine the distance between two GPS coordinates, the module uses the Haversine formula, which calculates the distance between two points on the Earth's surface. The module converts latitude and longitude coordinates from degrees to radians and calculates the distance using an Earth radius of approximately 3,958.8 miles. It then adds the distances between consecutive GPS points to determine the total distance traveled. By subtracting the timestamps of the first and last GPS points, the module determines the total elapsed time. Dividing the elapsed time in minutes by the distance traveled in miles produces the runner's average pace in minutes per mile. The module also includes validation checks to prevent pace calculations when the GPS data is insufficient or invalid. There must be at least two GPS points, timestamps must be in increasing order, and the total distance traveled must be greater than zero. If these conditions are not met, the module raises an error instead of returning an invalid pace. Sample GPS coordinates and timestamps are provided as example inputs for testing the implementation. This module establishes the foundation of the race-time prediction feature by converting recorded GPS data into an average pace that can be used in subsequent finish-time calculations. [feature:#67](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/67)

Once the pace calculation module was created, a simulated pace display was added to the mobile application prototype to demonstrate how updated pace information would be presented to runners during a marathon. The prototype/App.js file creates React state variables for the runner's current pace, which is initially set to ten minutes per mile, and the number of pace updates, which is initially set to zero. A setInterval() timer is set to execute once every 10,000 milliseconds, equivalent to ten seconds. When the timer executes, it updates the simulated current pace by adding 0.1 minutes per mile and increases the number of updates by one. Because React state variables are used, the screen automatically updates to reflect these values without requiring user input. The application displays the pace to two decimal places, the update frequency, the number of updates that have occurred, and a message indicating that the data is simulated. The interval is cleared when the screen is closed to prevent the timer from continuing to run in the background. Using simulated data at this stage allows developers to demonstrate the application's expected behavior without physically completing a run each time the interface is tested. It also allows the user interface and the Python pace calculation module to be developed independently. This implementation demonstrates that the pace can be displayed and updated every ten seconds, although the displayed pace is not yet calculated using the runner's actual GPS data. During future development, the pace calculation module will need to be integrated into the mobile application to replace simulated pace values with calculations based on recorded GPS points.
[feature:#67](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/67)

Following the development of the pace calculation module, the implementation of a baseline finish-time prediction model was completed. Implemented in Python and located in the prototype/prediction/finish_time.py file, the model contains a function for estimating a runner's total finish time. It takes the runner's current pace, distance completed, and elapsed time as inputs, along with the total race distance and historical pace data when available. The default race distance is set to 26.2 miles, representing a full marathon. The function begins by validating the race data and then determines the remaining distance by subtracting the distance completed from the total race distance. It then checks whether historical pace data is available. If available, the average of all valid historical pace values is calculated and combined with the current pace in equal measure. If either historical or current pace data is unavailable, a prediction can still be made using the available valid pace information. The estimated pace is then multiplied by the remaining distance to calculate the remaining time, which is added to the elapsed time. If there is no valid pace data and the race is incomplete, the function returns no prediction rather than an inaccurate one. A separate function was developed to calculate prediction error as a percentage of the actual finish time, along with an evaluation program located in prediction/evaluate_prediction.py that tested three simulated marathon scenarios. The prediction errors were 2.27%, 2.69%, and 1.52%, all within the 5% error limit established for the project. These initial tests demonstrate that the model functions as intended under simulated conditions. However, they do not establish its accuracy during actual marathons. Further testing with real historical race data will be necessary to determine whether the model can consistently satisfy the project's accuracy requirement in practice. [feature:#68](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/68)

### Prototype Skeleton and CI Implementation

By Sprint 2, a basic framework for the Marathon Tracker App prototype was created. This initial framework served as a foundation for developing the features of the application. The framework was built using React Native and Expo so that team members could test and run the application on supported devices and emulators. One reason for creating the prototype framework early was to ensure that team members could use the same development environment, structure, and framework for the project. All files associated with the prototype were placed inside the prototype/ directory to separate the application's implementation from the project's documentation. Within this directory, the App.js file contains the main application interface, index.js serves as the application's entry point, and package.json defines dependencies and commands for starting and testing the application. A README file was also created to guide developers through installing dependencies, setting up their environments, and running the application. Developers can use npm ci to install the required dependencies and npm start to launch the Expo development server. These instructions and the project's dependency files help reduce potential differences between developers' environments. As the application developed, separate directories were established to organize its different components. Functionality related to tracking the runner was placed inside the runner-app/ directory, while the Python modules responsible for pace calculations and finish-time predictions were developed inside the prediction/ directory. The spectator-view/ directory provides a designated location for future spectator functionality. A separate directory for Firebase configuration was also established, along with an environment variable template to assist developers in configuring external services without committing sensitive configuration values to the repository. These separate directories allow different components to be developed independently as team members work on different aspects of the application. This organization also makes it easier for developers to locate specific files and identify problems that may occur within individual components. The initial framework was not intended to provide a fully functional marathon tracking application, but rather to establish a consistent starting point for future development. By establishing this structure early, the team can focus on implementing individual features rather than repeatedly configuring the development environment. This makes the overall development and maintenance of the application more manageable as additional functionality, such as runner tracking, spectator access, and race-time prediction, is introduced throughout future sprints. [task:#49](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/49)

Once the prototype skeleton was built, automated testing was added to help ensure that new additions would not interfere with existing functionality. By the third sprint, the placeholder testing command had been replaced with Jest so that running the npm test command executed actual tests rather than simply returning a successful result. Jest was configured in the package.json file, and a directory named __tests__/ was created for the JavaScript test files. An initial test was created for a simple average pace calculation using a sample distance and elapsed time. Additional tests were later added for simulated pace updates and runner tracking. Tests for runner tracking use simulated GPS locations and Firebase operations so that testing can be performed without requiring an actual mobile device or an active Firebase connection. These tests cover several acceptance criteria, including starting and stopping runner tracking, handling denied location permissions, and recording the runner's location at five-second intervals. The project also uses continuous integration to automatically run tests and check repository requirements when a pull request is submitted. The workflow is defined in the .github/workflows/ci.yml file and contains three main jobs: Repository Harness, Prototype Build and Tests, and PR Discipline. The prototype testing job installs the required dependencies and executes the JavaScript tests through the npm test command. The workflow also supports Python testing by detecting the Python dependency file, installing the required testing tools, and executing tests through pytest. This allows the pace calculation and finish-time prediction modules to be tested alongside the JavaScript components. The Python tests cover situations such as insufficient GPS points, invalid timestamps, missing pace information, and incorrect race distances. The finish-time prediction tests were developed separately as part of Issue #68. The PR Discipline job ensures that a pull request references its associated issue, includes an AI usage disclosure, and provides information about how the submitted changes were verified. With automated testing in place, developers can identify potential issues before changes are merged into the main branch and have a consistent method of verifying changes regardless of their individual development environments. As new features are introduced, additional tests can be created to verify their corresponding acceptance criteria and reduce the possibility of breaking existing functionality. Although automated testing helps verify individual features, additional testing on physical devices and with actual marathon data will still be necessary to evaluate the application's overall performance and behavior under real-world conditions. [task:#64](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/64)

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

**Sprint 4 writing and upkeep.** We added the course Word template and conversion filter so the proposal exports with one command. We also updated the prototype README so its run and test steps match the current prototype. Our proposal sections were expanded to match what the prototype does now, mostly in the related work and the Firebase implementation. This was done in Sprint 4. The deliverables are the two export files in the proposal folder, the updated prototype/README.md, and proposal.md. [[task:#23]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/23) [[task:#90]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/90) [[task:#112]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/112)

## 5. Project Outcomes
Our final project outcome when finished will be a working marathon tracking app with three main sections that connect to each other. The first part is a React Native mobile app that runners use on their phones. The mobile app should be able to allow runners to record their GPS position every five seconds, post a photo and a short message at each mile, and see their own pace. [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59) [[feature:#63]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/63) [[feature:#67]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/67)

The second part is a public spectator website, which can be accessed with a shared link. The website should allow friends and family are able to follow the runner's live position and route on a map, read the runner's posts within ten seconds of upload, and see an estimated finish time that updates as the race goes on. [[feature:#69]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/69) [[feature:#71]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/71) [[feature:#74]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/74) [[feature:#68]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/68)

Finally our third part is the Firebase backend that connects the two sections. We will store user data, race information, and runner posts in Firebase. Both the mobile app and the website will connect to the same Firebase project using its public configuration values. Our Python prediction module estimates finish time from the runner's pace and past runs. Right now it runs on its own, and we plan to connect it to the backend so its estimates can reach the spectator page. [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[feature:#68]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/68)


Our current v0 build of the runner app is still in the prototype phase, but it already has a few working features. The prototype is built with React Native and Expo, and it launches with Expo so it can be opened on a phone with Expo Go or in an Android or iOS emulator. It has a start and stop button that records the phone's GPS position and saves it to Firestore every five seconds, and it shows a simulated pace display. The Firebase connection is checked by a smoke test, and our Python prediction module can calculate pace from GPS points and predict a runner's finish time from their current and past pace, with tests for both. Our automated tests run in continuous integration on every pull request and every push to main. Spectators can already follow a run on a map through a spectator view inside the app, but the public spectator web page isn't built yet. The steps to install, configure, test, and run the prototype are in prototype/README.md in our team repository. [[task:#49]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/49) [[feature:#59]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/59) [[feature:#61]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/61) [[task:#62]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/62) [[task:#64]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/64) [[feature:#67]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/67) [[feature:#68]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/68) [[feature:#69]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/69) [[task:#90]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/90)

The deliverables are the team GitHub repository with all of the source code and tests, the specification and design documents in docs/, user instructions for runners and spectators, this proposal, and the final project report.


## 6. Project Timeline

For our time line, team leads were assigned based on what sections they worked on this semster. The task are also organized based on order it needs to be completed and task objective number. The tracking data has to exist before it can be displayed, the spectator page has to exist before posts can show up on it, and the prediction needs real pace data from completed runs.

| Task (objective) | Milestone | Lead/Owner | Est. hours (team) | Sprint Weeks |
|---|---|---|---|---|
| Obj 1.1: Background GPS tracking every 5 sec | Tracking continues with phone locked | Marco Chavez | 40 | 1–2 |
| Obj 1.2: Spectator map with position and route | Live test run followed on spectator page | Jaime Castillo | 45 | 1–2 |
| Obj 2.1: Post upload with photo and 100 character limit | Runner posts saved with rules enforced | Cardin Phan | 40 | 3–4 |
| Obj 2.2: Posts shown within 10 sec | Posts appear on spectator page within 10 s | Luis Contreras | 30 | 3–4 |
| Obj 3.1: Pace from past and current runs every 10 sec | Pace shown live during a run | Roberto Covarrubias | 35 | 5–6 |
| Obj 3.2: Finish time prediction within 5% | Accuracy report against past races | Any members | 50 | 5–6 |
| End to end testing and fixes | All acceptance criteria pass together | All members | 40 | 7 |
| Documentation, final report, and demo | Final report and demo | All members | 30 | 7–8 |
| **Total** | | | **310** | |

The lead for each objective is the team member responsible for making sure it is finished and documented, not the only person working on it. Every member works during every sprint, and the hours listed are the total team hours for that objective.

This timeline expects CPSC 491 to run about sixteen weeks with two week sprints like this semester, which gives us eight sprints. It also expects all five of us to continue into CPSC 491 and put in around four to five hours a week each. We're counting on Firebase's free plan being large enough for building and testing, and on a free map account covering our map requests. At least two of us will need phones that can run Expo Go for live testing. For the finish time prediction, we'll need to record enough of our own runs, since public marathon results may not have the mile by mile data our model needs. If any of this falls through, we'll cut polish work in the last sprints before cutting any main objectives. [[task:#112]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/112)

## 7. AI Usage

Claude, ChatGPT, and Copilot were tools used for different jobs throughout this project. The first thing to note is that they were used for grammar checking and drafting pull requests. All the writing in the proposal was written by hand, and no drafts generated by AI were used within this proposal. However, AI was used to generate text and reference issues within the repo to aid our team throughout the project. The results from the AI were fact-checked by each team member before submitting their work. Tests such as debugging and checking the accuracy of specific results were verified by each individual and reviewed by a different team member unrelated to the pull request before approval. More specifically, the prototype code base was tested using Jest and pytest to determine if the scenarios the code would run would work as intended. Furthermore, once a prototype was run on a phone using Expo Go, the result was tested using the actual software to determine where things failed. In terms of work produced by AI, all of the prototype code was written by AI, and 1/3 of PR descriptions were written by AI. None of the proposal was written by AI, as it had to be written by hand, meaning AI could only be used for grammar and punctuation within the proposal. Similarly, files such as specs used AI for the same purpose.
**Roberto Covarrubias**

Throughout the Marathon Tracker App's development, I used ChatGPT as a supporting tool for programming, debugging, documentation, and understanding technical concepts. During the development process, I used AI to assist in creating the initial framework of the application, setting up automated testing, coding pace calculations, and building a baseline finish-time prediction model. AI also helped identify potential issues in the code and explained how to resolve problems I encountered with GitHub Actions and continuous integration. I examined the AI-generated code, ran the relevant tests, and evaluated the results before submitting my changes through pull requests. For the proposal, I used AI to organize my thoughts, generate outlines, provide reference paragraphs, and improve the grammar and clarity of my writing. Although AI assisted me throughout the project, I remained responsible for reviewing the information, understanding the code, and verifying the accuracy and functionality of my contributions before submitting them.

For my assigned proposal work, I used GitHub Copilot through Copilot SDK in
VS Code to grammar check and to verify that the proposal converts successfully
to DOCX with Pandoc. Copilot did not write or modify the prototype code for my
assigned work. I remain responsible for the accuracy of the proposal and for
the final interpretation of the project's acceptance criteria.
This disclosure accurately reflects the AI assistance I personally used for
this assigned work today.

**Jaime Castillo**

## 8. References

[1] Osborne, A., Mossman, H., Caporn, S., and Coulthard, E. Comparing the accuracy and precision of smartphone and specialist handheld GNSS receivers for use in ecological fieldwork. Ecological Solutions and Evidence, 6(1), e70015, 2025. https://doi.org/10.1002/2688-8319.70015

[2] Strava. Strava Features. https://www.strava.com/features (date accessed, 10/11/26)

[3] Nike. Nike Run Club. https://www.nike.com/nrc-app (date accessed, 10/11/26)

[4] AllTrails. AllTrails: Trail Guides & Maps. [https://www.alltrails.com/](https://support.alltrails.com/hc/en-us/sections/360003535812-AllTrails-Plus-features) (date accessed, 10/11/26)

[5] Strava. Strava Beacon. Strava Help Center. https://support.strava.com/hc/en-us/articles/224357527-Strava-Beacon (date accessed, 11/28/26)

[6] RTRT.me. Real-Time Race Tracking for World Class Events. https://rtrt.me/ (date accessed, 11/28/26)

[7] Nike. Can I Share My Run Location in the NRC App? Nike Help. https://www.nike.com/help/a/nrc-location-sharing (date accessed, 12/17/26)

[8] Nike. How Do I Share My NRC Run on Social Media? Nike Help. https://www.nike.com/help/a/nrc-share (date accessed, 12/17/26)

[9] Garmin. Use Garmin LiveTrack to Track Activities in Real Time. Garmin Stories, Aug. 3, 2017. https://www.garmin.com/en-US/blog/fitness/use-garmin-livetrack-track-activities-real-time/ (date accessed, 12/18/26)


