# Original Notice Board Posts Review (Commit `bde75d2`)

> [!IMPORTANT]
> **Owner Review Instructions:**
> - These posts and stories were extracted 1:1 from the original notice board prototype in commit `bde75d2`.
> - **Nothing has been imported into the database.** All items are set to `"approved": false` by default in [`content/notices/original-posts.json`](file:///c:/Projects/bbaeasynotes/content/notices/original-posts.json).
> - To publish any item:
>   1. Edit the text in [`content/notices/original-posts.json`](file:///c:/Projects/bbaeasynotes/content/notices/original-posts.json) to resolve any flagged unbacked claims.
>   2. Set `"approved": true` for that specific item.
>   3. Run the backend importer with `--apply` (after owner confirmation).

---

## Metric & Fabrication Audit

In the original commit `bde75d2`, posts had hardcoded metrics and mock comments:
- **`post-welcome`:** `likes: 3840, comments: 298, shares: 215` + 2 fake comments (`aayush_k`, `neha_sharma`)
- **`post-video-1`:** `likes: 3120, comments: 245, shares: 180` + 2 fake comments (`sarah_bba`, `kiran_m`)
- **`post-feedback`:** `likes: 2150, comments: 116, shares: 84` + 2 fake comments (`sunil_p`, `bbaeasynotes`)
- **`post-video-campus`:** `likes: 2680, comments: 164, shares: 112`
- **`post-video-comic`:** `likes: 2290, comments: 132, shares: 95`

**Remediation:** Per Task NB2 and Part 1 instructions, all fabricated engagement counters, like numbers, share tallies, and simulated user comment threads have been completely omitted.

---

## Posts (Feed Items)

### 1. `welcome-post`
- **Kind:** `post`
- **Tag:** `Welcome`
- **Pinned:** Yes
- **Image:** `/notices/updatedsitelogo.png`
- **Video:** `None`
- **Title:** `Welcome to BBA EasyNotes – Learn Smart. Score Better.`
- **Body Text:**
  ```text
  Welcome to our site! 🎓 Welcome to BBA EasyNotes – Learn Smart. Score Better. Your all-in-one resource hub for verified BBA notes, 10-year question archives, syllabus outlines, and model exams. Bookmark this site and let's ace your board exams together! 📚✨
  ```
- **Audit Flags:**
  - `unbacked-claim: 'verified BBA notes'` — No formal accreditation or third-party verification body exists.
  - `unbacked-claim: '10-year question archives'` — The site does not currently host 10 full consecutive years of question papers across all subjects.
  - `unbacked-claim: 'Official Portal' / 'OfficialLaunch'` — The platform is an independent student initiative, not an official university branch.

---

### 2. `official-logo-reveal`
- **Kind:** `post`
- **Tag:** `Update`
- **Pinned:** No
- **Image:** `/notices/animated-reveal-thumb.jpg`
- **Video:** `https://bbaeasynotes.com/videos/Animated_logo_reveal_for_BBA_d0a9b72c_1080p.mp4`
- **Title:** `Official Animated Logo Reveal! 🎬`
- **Body Text:**
  ```text
  Official Animated Logo Reveal! 🎬 Built from the ground up for BBA scholars across Nepal. Welcome to the brand new BBA Easy Notes experience! 🚀✨
  ```
- **Audit Flags:**
  - `unbacked-claim: 'Official'` — Site is independent, not an official university entity.
  - `url-format` — Converted relative video URL `/videos/...` to absolute HTTPS URL to adhere to backend schema constraints.

---

### 3. `community-feedback-request`
- **Kind:** `post`
- **Tag:** `Info`
- **Pinned:** No
- **Image:** `/notices/megaphone.png`
- **Video:** `None`
- **Title:** `Notice to Students: Help Us Improve BBA Easy Notes!`
- **Body Text:**
  ```text
  If anything on the site is missing, incomplete, or portrayed incorrectly, please feel free to contact us! We genuinely want your honest feedback on what is lacking.

  Also, if you have question papers, syllabus files, formula sheets, or topper summaries from your college, we invite you to share them with us. Your contributions help us build the best, most comprehensive learning platform for all BBA students across Nepal! Tap '+ Request Post' at the top or reach out to us anytime.
  ```
- **Audit Flags:**
  - `unbacked-claim: 'best, most comprehensive learning platform for all BBA students across Nepal'` — Promotional superlative.
  - `feature-mention: '+ Request Post at the top'` — Only visible when opening the notice drawer modal, not in primary site navigation.

---

### 4. `campus-life-study-sessions`
- **Kind:** `post`
- **Tag:** `News`
- **Pinned:** No
- **Image:** `/notices/bba-life-1.jpg`
- **Video:** `https://bbaeasynotes.com/videos/Students_studying_on_college_campus_d8cd440d_1080p.mp4`
- **Title:** `Campus Life & Study Sessions 🏛️📚`
- **Body Text:**
  ```text
  Campus Life & Study Sessions 🏛️📚 Collaborative study sessions in action! Share your notes with friends, practice mock sets together, and conquer the exams. You've got this! 🙌⚡
  ```
- **Audit Flags:**
  - `staged-media` — Both the photo (`bba-life-1.jpg`) and the video are stock/AI generated assets, not an actual Nepali college classroom.

---

### 5. `comic-intro-animation`
- **Kind:** `post`
- **Tag:** `Info`
- **Pinned:** No
- **Image:** `/notices/bbaeasynoteslogo.jpg`
- **Video:** `https://bbaeasynotes.com/videos/Comic_logo_intro_animation_ce9d7018_1080p.mp4`
- **Title:** `Comic Edition Intro Animation! 💥`
- **Body Text:**
  ```text
  Comic Edition Intro Animation! 💥 Study materials don't have to be boring. Keeping your exam prep creative, engaging, and easy! 📚⚡
  ```
- **Audit Flags:**
  - `promotional` — Short creative promotional logo snippet.

---

## Stories (Highlights Row)

### 6. `story-welcome`
- **Kind:** `story`
- **Tag:** `Welcome`
- **Image:** `/notices/updatedsitelogo.png`
- **Title:** `Welcome`
- **Body:** `Welcome to BBA EasyNotes – Learn Smart. Score Better. Your resource hub for notes, questions, and syllabus outlines.`

### 7. `story-logo-reveal`
- **Kind:** `story`
- **Tag:** `Update`
- **Image:** `/notices/bbaeasynoteslogo.png`
- **Video:** `https://bbaeasynotes.com/videos/Animated_logo_reveal_for_BBA_d0a9b72c_1080p.mp4`
- **Title:** `Logo Reveal`
- **Body:** `Official Animated Logo Reveal! Built from the ground up for BBA scholars across Nepal.`

### 8. `story-campus-life`
- **Kind:** `story`
- **Tag:** `Info`
- **Image:** `/notices/bba-life-1.jpg`
- **Video:** `https://bbaeasynotes.com/videos/Students_studying_on_college_campus_d8cd440d_1080p.mp4`
- **Title:** `Campus Life`
- **Body:** `Collaborative study sessions in action! Share notes with friends and conquer your exams.`

### 9. `story-comic-intro`
- **Kind:** `story`
- **Tag:** `Info`
- **Image:** `/notices/bbaeasynoteslogo.jpg`
- **Video:** `https://bbaeasynotes.com/videos/Comic_logo_intro_animation_ce9d7018_1080p.mp4`
- **Title:** `Comic Intro`
- **Body:** `Study materials don't have to be boring. Keeping your exam prep creative, engaging, and easy!`

### 10. `story-feedback`
- **Kind:** `story`
- **Tag:** `Info`
- **Image:** `/notices/megaphone.png`
- **Title:** `Feedback`
- **Body:** `Help us improve BBA Easy Notes! Share question papers, syllabus files, and suggestions.`
