<template>
  <article class="app">
    <header class="app__header">
      <img
        class="app__icon"
        src="/orange-slices/icon.png"
        width="96"
        height="96"
        alt="The Orange Slices Club app icon"
      />
      <h1 class="h3">Orange Slices Club</h1>
      <p class="app__lede">
        An iPhone app for the workouts your Fitbit records. It turns each
        run, walk and game into something worth looking back at, and keeps
        all of it on your phone.
      </p>
      <small class="app__status">
        In private testing on TestFlight. Not yet on the App Store.
      </small>
    </header>

    <section class="app__section">
      <h2 class="h5">What it does</h2>
      <ul class="app__list">
        <li>
          <strong>Shows every workout</strong> with its time, distance, pace,
          heart rate and route, on one screen made to be read at a glance.
        </li>
        <li>
          <strong>Scores your effort</strong> from 1 to 8, worked out from how
          hard your heart was working and for how long.
        </li>
        <li>
          <strong>Hands out badges</strong> for your fastest mile, your
          longest run, and totals such as 100 miles in a year.
        </li>
        <li>
          <strong>Records workouts itself,</strong> with a live map and live
          heart rate from your band.
        </li>
        <li>
          <strong>Remembers places and photos</strong> you add to a workout.
        </li>
      </ul>
    </section>

    <section class="app__section">
      <h2 class="h5">Why it asks for your Google data</h2>
      <p>
        A Fitbit saves its data to your Google account. To show you your
        workouts, Orange Slices Club asks to sign in with Google and read
        that data. Access is read-only, and it is used for one purpose: to
        show your own activity back to you inside the app.
      </p>
      <ul class="app__list">
        <li>
          <strong>Activity and fitness:</strong> to list your workouts and
          their figures.
        </li>
        <li>
          <strong>Health metrics:</strong> to chart heart rate and score
          effort.
        </li>
        <li>
          <strong>Location:</strong> to draw the route of a workout on a map.
        </li>
      </ul>
      <p>
        What it reads is stored on your iPhone and sent nowhere else. There
        are no Orange Slices servers, no account to create, no ads and no
        analytics.
      </p>
      <p>
        <NuxtLink
          class="app__link"
          to="/orange-slices/privacy"
          >Read the privacy policy</NuxtLink
        >
      </p>
    </section>

    <footer class="app__footer">
      <small>
        Made by
        <NuxtLink
          class="app__link"
          to="/"
          >Matthew Pence</NuxtLink
        >. Fitbit is a trademark of Google LLC; Orange Slices Club is not
        affiliated with Google or Fitbit.
      </small>
    </footer>
  </article>
</template>

<style scoped lang="scss">
  .app {
    display: flex;
    flex-direction: column;
    gap: 5.6rem;
    margin: 0 auto;
    max-width: 68rem;
    color: #1a1a17;
  }

  .app__header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.6rem;
  }

  .app__icon {
    margin-bottom: 0.8rem;
    width: 9.6rem;
    height: 9.6rem;
    border-radius: 2.2rem;
  }

  .app__lede {
    color: #1a1a17;
  }

  .app__status {
    color: #6b6a63;
  }

  .app__section {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }

  .app__list {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
    padding-left: 2rem;
    font-size: clamp(1.7rem, 1.24vw, 1.9rem);
    line-height: 1.5;
  }

  .app__link {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.2em;
    transition: color var(--ease);

    &:hover {
      color: #c2570c;
    }
  }

  .app__footer {
    color: #6b6a63;
  }
</style>

<script setup lang="ts">
  // The home page of the Orange Slices iPhone app. Its address and the name in
  // its heading are given to Google for sign-in verification, so neither
  // should change without updating the Google Cloud project.
  useHead({
    title: 'Orange Slices Club',
    meta: [
      {
        name: 'description',
        content:
          'Orange Slices Club is an iPhone app for the workouts your Fitbit records, kept on your phone.',
      },
    ],
    link: [{ rel: 'canonical', href: 'https://ohiosveryown.co/orange-slices' }],
    bodyAttrs: { style: 'background: #f3f1ea' },
  })
</script>
