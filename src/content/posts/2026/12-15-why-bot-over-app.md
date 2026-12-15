---
title: 'Why I Chose a Bot Over an App to Run My Community'
date: 2026-12-15
image: ./hero-why-bot-over-app.webp
---

Lately I have been doing something new for me: being part of a community.
I am introverted by nature, and for most of my life my hobbies were things
I did alone in front of a screen. Then I started riding an electric
scooter, spent two years on it, and only moved to an electric unicycle in
the last three months. Around a year into riding the scooter, I joined an e-scooter community.
Eventually things did not go well there, and some of us left and built
EvRyde Indonesia from the start, a personal electric vehicle community of
our own, with our ideals at its core. Somehow the
introvert ended up meeting people every Friday night. Like most
communities, our real home is a WhatsApp group.

When I started thinking about how to help manage the community, the
obvious answer was an app. A member app with registration, a gamification system,
a marketplace. I am a programmer, building an app is the thing I know how
to do.

But the more I thought about it, the more the app felt like the wrong
shape. Our members did not join EvRyde to use software. They joined to
ride, and to talk about riding, and that talking already happens in
WhatsApp all day. An app would have asked them to leave the place where
the community lives and come to a place I built. So I asked a different
question: what if the software came to them instead?

I chose a bot. This is why.

## The app nobody installs

Every community app starts with the same problem: nobody wants to install
it. Members already have WhatsApp open all day. Asking them to download
another app, create another account, and remember another password is
asking them to do homework before they can join a hobby.

A bot lives where the community already is. Registration is a chat.
The leaderboard is a chat. Selling a used helmet is a chat. There is no
install step, no app store review, no version fragmentation, and no
"please update to the latest version" announcements. When I fix a bug,
every member gets the fix instantly, because there is only one copy of
the software and it runs on my server.

## Identity comes free

An app needs accounts, and accounts need verification. Email links, OTP
codes, password resets. All of that exists to answer one question: is this
person who they claim to be?

On WhatsApp, that question is already answered. When someone chats with
our bot, they are chatting from their own number. Their identity is the
phone number itself, verified by the simple fact that they hold the phone.
Our registration needs no OTP at all. The bot asks for a name and a
callsign, walks them through the community rules, and only then hands over
the group invite link.

That last part mattered. Before the bot, registration was a Google Form
and the group link was shared around. Anyone holding the link could walk
in. Now the link is the reward at the end of a guided conversation, and we
know exactly who is inside.

## Engagement is a conversation, not a screen

An app waits to be opened. A bot can start the conversation.

Every morning at seven, our bot posts yesterday's top riders to the group.
Every Friday evening, it announces the week's winner, and the winner who
shows up at the meetup gets a free meal. Members reply, tease each other,
and plan the next ride. That daily rhythm is the community staying alive,
and it happens in the same thread where members already talk.

Try getting that from an app notification. People mute app notifications.
They read their group chat.

## What it cost me

Choosing a bot is not free. The bot is one server I have to keep alive,
and when it goes down, it goes down in public. Members mention the bot in
the group and get silence. Someone tries to register and nothing answers.
An app failing is a spinner on one phone. A bot failing is the whole
community watching the doorman not show up for work.

We lived that recently. Our cloud provider went down and stayed down, and
the bot had to move house in a morning, pairing and all, while members
waited. It came back, but I learned that running a bot means being on call
for a community, not just shipping software to one.

The quieter failures are stranger. Our bot thinks with an LLM, and when
the model errors or its credentials expire, the bot does not crash. It
just stops answering, or answers like it forgot who everyone is. Members
cannot tell the difference between a dead server and a confused brain, and
honestly, neither can I until I read the logs.

## The short version

An app asks the community to come to your software. A bot brings your
software to the community. For a hobby group that lives in WhatsApp, that
difference is everything: no installs, identity for free, and engagement
that happens where people already are.

Next time I will write about how the bot actually works: one number, two
linked devices, and why registration is a guided state machine instead of
free chat.
