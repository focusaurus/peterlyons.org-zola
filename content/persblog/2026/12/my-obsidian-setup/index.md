+++
title = "My Obsidian Setup"
date = 2026-12-30T16:25:37Z
transparent = true
+++

Here's a quick post detailing how I use [Obsidian](https://obsidian.md/) for a knowledge system these days. My setup is pretty stable and works reasonably well for me.

## Tooling: Obsidian Sync

I have a paid subscription to Obsidian Sync ($5/month) so I run on my laptops, phone, and tablet. It works great and I enjoy supporting this awesome company and application.

## Tooling: Obsidian CLI

I use the Obsidian CLI for some scripting and automation. This is mostly about capturing 1-liner content in a super low-friction way at any point.

## Tooling: Systemd User Timers and Scripts

I run timers in systemd as my main laptop user that can handle periodic maintenance tasks on my vaults.

## Tooling: Custom Plugin Workflow

I had claude code fix some minor annoyances in a custom plugin. I have a git repo for this and can easily install updated versions into my personal vault. My personal vault is set to sync plugins via Obsidian Sync (paid subscription) on both desktop and mobile. So once I add a feature I can easily add install an updated plugin on desktop and it syncs to mobile in a moment. I've only done a few features in it so far, but over time it will be my kitchen sink for assorted custom functionality.

## Tooling: Calendar Integration

I have a script using the `gcal-cli` to grab events from my Google Calendar and copy them into today's daily note. I don't rely on this too heavily but it is at the moment working and useful.

## Vaults

I use 3 separate vaults based on legal (work notes belong to my employer) and security (level of sensitivity) boundaries.

1. Work
1. Personal
   a. Nothing overly sensitive. OK to sync to work computer.
   a. OK to sync to mobile devices
1. Private
   a. Sensitive health and financial info.
   a. I generally never clone or sync this repo. I just take backups.

## Daily Notes (Agenda)

I have never kept extensive meeting notes or diary-style journal entries. And the few I do, I only very rarely search through or reference them. But I do jot down some quick notes on what I am doing. The main use I have for daily notes is a detailed agenda. This is templated using a bash script that encodes weekly and monthly patterns.For example, if I have something I usually do on Mondays, there will be a todo for that when the daily note for a Monday gets generated. Same thing for monthly chores I do at the start of a new month.

I can quickly append a note like ("met with Sue about migration project") with an OS-level hot key that puts up a small dialog box, captures a line of text either from the system clipboard or by me typing it in, and appends it to today's daily note with a timestamp. I have hotkeys for journal entries as well as adding tasks on the fly.

For navigating between daily notes, I recently implemented an automatic GUI for this with claude code that let's me easily jump to adjacent days.

![daily note nav plugin GUI](./obsidian-daily-note-nav.png)

For creating these notes on a rolling week into the future, I have a systemd user timer unit that runs and ensures the notes exist for the upcoming week.

## Archive Directory Structure (PARA)

I loosely use [The PARA Method](https://fortelabs.com/blog/para/) to organize my folders. I have a directory for each year at the root of my vault, and daily notes are `YYYY/MM-DD.md`. I don't like deep directory trees, so I don't have directories for a month. A full year of daily notes is fine. I then have `resources`, `areas`, and `projects` as per PARA. Most of my projects are brief and simple enough to just be a section in the daily notes. Sometimes they get their own file, and very rarely a directory if I need some supporting files or whatever.

## Tasks

Tasks are really my primary use of Obsidian. I use the amazing [Tasks Plugin](https://community.obsidian.md/plugins/obsidian-tasks-plugin) which allows me to put tasks in any note in the vault and then run queries against a task DB and project views into any note. I group tasks by aspirational completion deadline with 3 tiers: daily, weekly, monthly. I use tags for this (`#td`, `#tw`, `#tm`). I hate typing `#` on iOS on screen keyboard, so I use iOS **text replacement** to let me type `qtd` and get `#td` written into the note.

## Hobby Task Tracking

I have quick capture hotkeys set up to add tasks to my hobby plan. These tend to sit around for a long time before I get to them. So I shove them into a capture inbox and then sometimes organize them into categories (woodworking, sewing, linux, 3D printing, etc).

## Grocery list

I keep my grocery list in a simple file of markdown checkboxes. I use a plugin to sort them first by undone then by name. I'll probably have claude code integrate that into my personal plugin instead as the community one I use has some foibles. One of the things my custom plugin does is add extra line-height to the `groceries.md` note specifically to make it easier to mark the correct item done on mobile via tap.

## Monthly Tasks

I have a more standard template with a giant todo list for monthly tasks (house cleaning, finances, etc).

## Packing Lists

I have a giant primary packing list template with everything for all kinds of trips (swimming stuff, rental car stuff, cold weather gear, etc). For each trip, I start with the primary template and just delete everything that does not apply to this trip. It works great and I have years and years of refinements to it. I organize it by what goes in which bag - rollaboard, laptop bag, toiletry kit, etc.

## Gripes

I don't really like how open files/tabs are managed on mobile. I would like to maybe be able to swipe sideways to navigate across notes as I often am going between 2 or 3 notes for my normal workflow.
