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


Problem & Difference
The problem is that the cost to entry for these softwares either cost too much or require proprietary equipment to track where youre running. By using something you have every day, such as a smart phone, we will be able to use GPS data to map routes, store logs, and develop running styles. We plan to implement machine learning into the program somehow to make it stand out, whether to have algorithms optimize running patters, or routes. We plan to have this app be a hub for runners, or just people who exercise. 
 
### 1.1 Related Work
<!-- Task #13: Related Work comparative analysis in progress. -->

> Describe the related or existing work in detail. This section is like a
> survey on the selected problem or topic.

〈Your survey. Cite with bracketed numbers matching §8 — every reference must
be a source your team has actually read.〉

**Do a comparative analysis, not a list of summaries.** Find the existing
ideas, products, papers, or tools that attack the same problem and compare
them against each other on the dimensions that matter for your project, with
honest pros and cons. Then say plainly what your project does differently and
why that difference is worth the effort.

| Existing approach | What it does | Pros | Cons | Why ours differs |
|---|---|---|---|---|
| 〈product / paper [1]〉 | 〈…〉 | 〈…〉 | 〈…〉 | 〈…〉 |
| 〈product / paper [2]〉 | 〈…〉 | 〈…〉 | 〈…〉 | 〈…〉 |
| 〈product / paper [3]〉 | 〈…〉 | 〈…〉 | 〈…〉 | 〈…〉 |

〈Discuss the table in prose — the table is evidence, the paragraph is the
argument. "Nothing like this exists" is almost never true and reads as a
missing survey; if a close competitor exists, say so and explain why you are
still building this.〉

### 1.2 Problem Statements

**P1: Difficulty tracking runners during marathon events.** During a marathon, it can be difficult for spectators to keep track of a runner's location and progress throughout the race. This becomes especially difficult during larger events where runners are spread out across different parts of the course. As a result, friends and family may have trouble knowing where a runner is or when they might reach a certain location.

**P2: Lack of communication between runners and spectators.** Most running applications focus on tracking an individual's distance, pace, and overall performance. While this information is useful for runners, it does not always provide a way for spectators to stay updated during an ongoing race. This makes it harder for friends and family who cannot attend the event to follow along with a runner's experience.

| Problem | Addressed by |
|---|---|
| P1: Difficulty tracking runners during marathon events | Goal 1 (Epic #4) |
| P2: Lack of communication between runners and spectators | Goal 2 (issue pending) |


## 2. Goals and Objectives

> Describe goals and objectives. Goals are general statements of what you are
> trying to accomplish with the project or problems to solve. Objectives are
> specific, measurable statements of what you want to complete to reach the
> project goals. Most projects have 2-3 goals.
>
> List the objectives for each goal. To write objectives, look at the goal
> statement and list what you need to complete using action words like use
> case names in order to meet the goal.
>
> Note that the goals and objectives in a proposal will be an important
> metric to evaluate whether or not you successfully finished your project
> when you turn in your final project report.

Each **goal** is tracked as an **Epic** issue and each **objective** as a
**User Story** issue in the team repository (see the setup guide's *Epics and user stories* section).
**Every epic and user story in the repository is linked from this section** —
CI gate G8 fails if one exists that this section does not link. That is what
keeps the goals in this document and the work on the board from drifting
apart.

Write each objective the way the guidance above asks — **an action word plus
the measure that says it is done**, not a role-play sentence:

- **Goal 1: Live Runner Tracking** [[epic:#4]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/4)
  - Objective 1.1: Track position during live event using phone, updating the position every 5 seconds. [[story:#28]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/28)
  - Objective 1.2: Display position of runner and route every 5 seconds. [[story:#29]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/29)
- **Goal 2: Posts and Shareable Web Page** [[epic:#26]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/26)
  - Objective 2.1: Allow runners to share posts into public web pages which will contain images and text uploaded by the user at each mile with a limit of 1 photo and 100 characters of text. [[story:#30]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/30)
  - Objective 2.2: Display each post within 10 seconds of user upload. [[story:#31]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/31)
- **Goal 3: Race Time Prediction** [[epic:#27]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/27)
  - Objective 3.1: Determine runner's pace using past and current runs. Pace is shown every 10 seconds. [[story:#32]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/32)
  - Objective 3.2: Predict the finish time of a race within a 5 percent margin of error against previous races. [[story:#33]](https://github.com/markachavez2003-lab/CPSC490-G11-5Guys/issues/33)

## 3. Proposed Approaches

> Describe your proposed approach to solve the problem, specifying how you
> will achieve the stated goals. List some possible strategies.

〈Your approach — **clear and concise**. State the strategy you chose, the
alternatives you considered, and the reasoning that decided between them.
Think of this as the argument, not the manual: a reader should finish this
section understanding *what* you will do and *why that* rather than the
alternatives.〉

**Keep the details out of this section.** Tooling, platforms, frameworks,
DBMS choices, environment setup, diagrams, and the work breakdown all belong
in §4 (Required Environment, Resources, and Planned Activities). If a
sentence here names a version number, a library, or a configuration, it
probably belongs in §4 — leave a pointer instead ("the implementation stack
is detailed in §4").

〈A few paragraphs, or a short list of candidate strategies with one line of
trade-off each. If it runs past a page, you are writing §4.〉

## 4. Required Environment, Resources, and Planned Activities

> Review the required and available resources and environment to complete
> your project. For example, server, platform, software tools, operating
> systems, DBMS, or any required skills.
>
> Describe the expected activities to achieve the stated goals, e.g.,
> software development process.

〈Your environment, resources, and planned activities.〉

**Diagrams belong in this section.** Include at minimum a high-level
architecture diagram and a system (context) diagram; add the ER/EER model and
a data-flow diagram where they help the reader understand what you are
building and what it depends on. Draw them with any graphical tool
(Lucidchart, draw.io, Miro, Mermaid, ERDPlus, Figma), keep the authoritative
copies in `docs/design/` with both editable source and exported image, and
reference them here.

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
buildable. CI gate G9 fails if a document exists in `docs/specs/` or
`docs/design/` that this section does not link.

| Document | Kind | Covers | Issues |
|---|---|---|---|
| 〈docs/specs/account-management.md〉 | specification | 〈account management requirements〉 | 〈#n, #n〉 |
| [`docs/design/architecture.md`](../docs/design/architecture.md) | design | system architecture, context, and live position update sequence | #46, parent #29 |

〈The scaffold ships `docs/specs/example-spec.md` and
`docs/design/example-design.md` as worked examples — read them, then delete
them once you have your own, and list yours here.〉

〈Replace these rows with your own. Each document names its epic and stories
in its own first lines too (gate G2), so the trail runs both ways.〉

### Planned activities — the work items

The goals and objectives live in §2 as epics and user stories. **This section
links every *other* work item: features, enhancements, bugs, tasks, and
sub-tasks** — the concrete activities that deliver those objectives. CI gate
G8 fails if such an issue exists that this section does not link.

| Issue | Type | Activity | Parent | Owner | Sprint |
|---|---|---|---|---|---|
| 〈#n〉 | 〈task〉 | 〈stand up the prototype login endpoint〉 | 〈#story〉 | 〈owner〉 | 〈Sprint 1〉 |
| 〈#n〉 | 〈feature/enhancement/bug/task/sub-task〉 | 〈…〉 | 〈#story〉 | 〈…〉 | 〈…〉 |

〈Replace these rows with your own, and keep the table current as you file new
issues — with §2 it gives a reader every planned activity in one place, each
traceable to the objective it serves.〉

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

> Per the course AI policy (see the syllabus, Use of AI Tools), disclose the
> AI tools used in preparing this proposal and the prototype: which tools,
> for what tasks (e.g., code generation, test writing, debugging,
> diagramming), and approximately what fraction of each artifact was
> AI-assisted.
>
> Reminder: the prose of this proposal must be your own writing. You remain
> fully responsible for the correctness of all AI-assisted work, including
> the prototype code.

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
> Recognition. Kluwer Academic Publishers, 1998.
> [2] Chen, P., Fan, R., and Lin, C. A study on SMO-type decomposition
> methods for support vector machines. IEEE Transactions on Neural Networks,
> 2006.
> [3] For Wikipedia, specify the URL here
> [4] For a web source, specify the URL here plus date accessed

〈Number references in the order first cited and cite them in the text as
[1], [2]. Every entry must be a source a team member has actually read and
can produce on request.〉
