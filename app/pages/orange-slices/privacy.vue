<template>
  <article class="policy">
    <header class="policy__header">
      <small class="policy__eyebrow">Orange Slices</small>
      <h1 class="h3">Privacy policy</h1>
      <p class="policy__lede">
        Orange Slices is an iPhone app that shows the workouts your Fitbit
        records. Your data is read from your Google account, kept on your
        phone, and sent nowhere else. There are no Orange Slices servers.
      </p>
      <small class="policy__date">Effective 30 December 2026</small>
    </header>

    <section class="policy__section">
      <h2 class="h5">Who this covers</h2>
      <p>
        Orange Slices, listed on the App Store and TestFlight as Orange Slices
        Club, is made by Matthew Pence. This policy covers the app. It says
        what the app reads, where that data is kept, and how to remove it.
      </p>
    </section>

    <section class="policy__section">
      <h2 class="h5">What the app reads from Google</h2>
      <p>
        When you sign in with Google, the app asks for read-only access to
        the health data your Fitbit saves to your Google account:
      </p>
      <ul class="policy__list">
        <li>
          <strong>Activity and fitness:</strong> your workouts, with their
          time, distance, pace, steps and calories.
        </li>
        <li>
          <strong>Health metrics:</strong> heart rate during a workout, and
          the heart-rate zones worked out from it.
        </li>
        <li>
          <strong>Location:</strong> the route of a workout, when one was
          recorded.
        </li>
        <li>
          <strong>Sleep:</strong> the app asks for this permission but does
          not read sleep data in its current version.
        </li>
      </ul>
      <p>
        The app can only read. It cannot change or delete anything in your
        Google account.
      </p>
    </section>

    <section class="policy__section">
      <h2 class="h5">How that data is used</h2>
      <p>
        Only to show you your own workouts: the lists, maps, charts, effort
        scores and badges you see in the app. All of it is worked out on your
        phone.
      </p>
      <p>The app does not:</p>
      <ul class="policy__list">
        <li>send your Google data to any server, ours or anyone else's;</li>
        <li>share or sell it;</li>
        <li>use it for advertising;</li>
        <li>use it to train AI or machine-learning models;</li>
        <li>let any person other than you read it.</li>
      </ul>
      <p>
        Orange Slices' use and transfer of information received from Google
        APIs adheres to the
        <a
          class="policy__link"
          href="https://developers.google.com/terms/api-services-user-data-policy"
          rel="noopener"
          >Google API Services User Data Policy</a
        >, including the Limited Use requirements.
      </p>
    </section>

    <section class="policy__section">
      <h2 class="h5">Where it is kept</h2>
      <p>
        On your iPhone, inside the app. The app's store is encrypted while
        the phone is locked and is left out of iCloud and computer backups,
        so it does not leave the phone that way either. Your Google sign-in
        is kept in the phone's keychain.
      </p>
    </section>

    <section class="policy__section">
      <h2 class="h5">What the app reads from your phone</h2>
      <p>Each of these is asked for by iOS before the app can use it:</p>
      <ul class="policy__list">
        <li>
          <strong>Location,</strong> while the app is open: to show the map
          before a workout, to record a route and distance, and to note where
          a workout started. You can record with location turned off.
        </li>
        <li>
          <strong>Motion:</strong> the barometer for climbs and the step
          counter for steps, during a workout you record.
        </li>
        <li>
          <strong>Bluetooth:</strong> live heart rate from your band during a
          workout you record.
        </li>
        <li>
          <strong>Photos:</strong> only the ones you pick. The app keeps its
          own copy and never sees the rest of your library.
        </li>
      </ul>
      <p>Everything in this list stays on your phone.</p>
    </section>

    <section class="policy__section">
      <h2 class="h5">Apple services</h2>
      <p>The app uses three services from Apple, and no other company's:</p>
      <ul class="policy__list">
        <li>
          <strong>Apple Maps.</strong> Showing a map asks Apple for the map of
          that area. To name the place a workout happened, the app sends
          Apple one point for that workout, never the route. If you search
          for a place, what you type goes to Apple.
        </li>
        <li>
          <strong>Apple Health.</strong> If you allow it, workouts you record
          in the app are saved to Health as a backup. The app reads back only
          what it saved.
        </li>
        <li>
          <strong>TestFlight.</strong> If you install a test version, Apple
          may collect crash reports and usage details under its own terms.
        </li>
      </ul>
    </section>

    <section class="policy__section">
      <h2 class="h5">Removing your data</h2>
      <ul class="policy__list">
        <li>
          <strong>In the app:</strong> "Disconnect and delete data" removes
          every workout, map picture and log the app holds, and signs you out
          of Google.
        </li>
        <li>
          <strong>Deleting the app</strong> removes everything it stored.
        </li>
        <li>
          <strong>At Google:</strong> you can take away the app's access at
          any time at
          <a
            class="policy__link"
            href="https://myaccount.google.com/permissions"
            rel="noopener"
            >myaccount.google.com/permissions</a
          >.
        </li>
        <li>
          <strong>In Apple Health:</strong> workouts saved there stay until
          you delete them in the Health app.
        </li>
      </ul>
      <p>
        Because nothing is held on a server, there is no copy for us to
        delete or hand over.
      </p>
    </section>

    <section class="policy__section">
      <h2 class="h5">Children</h2>
      <p>Orange Slices is not meant for children under 13.</p>
    </section>

    <section class="policy__section">
      <h2 class="h5">This website</h2>
      <p>
        This site counts visits with Plausible, which uses no cookies and
        does not identify you. It is separate from the app, which has no
        analytics at all.
      </p>
    </section>

    <section class="policy__section">
      <h2 class="h5">Changes and contact</h2>
      <p>
        If this policy changes, the new version and its date will be posted
        on this page. Questions can be sent through
        <NuxtLink
          class="policy__link"
          to="/"
          >ohiosveryown.co</NuxtLink
        >.
      </p>
    </section>
  </article>
</template>

<style scoped lang="scss">
  .policy {
    display: flex;
    flex-direction: column;
    gap: 5.6rem;
    margin: 0 auto;
    max-width: 68rem;
    color: #1a1a17;
  }

  .policy__header {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }

  .policy__eyebrow {
    color: #c2570c;
  }

  .policy__lede {
    color: #1a1a17;
  }

  .policy__date {
    color: #6b6a63;
  }

  .policy__section {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }

  .policy__list {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
    padding-left: 2rem;
    font-size: clamp(1.7rem, 1.24vw, 1.9rem);
    line-height: 1.5;
  }

  .policy__link {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.2em;
    transition: color var(--ease);

    &:hover {
      color: #c2570c;
    }
  }
</style>

<script setup lang="ts">
  // The privacy policy for the Orange Slices iPhone app. Its address is given
  // to Google and Apple, so it must not move.
  useHead({
    title: 'Orange Slices privacy policy',
    meta: [
      {
        name: 'description',
        content:
          'What the Orange Slices iPhone app reads, where it is kept, and how to remove it.',
      },
    ],
    link: [
      {
        rel: 'canonical',
        href: 'https://ohiosveryown.co/orange-slices/privacy',
      },
    ],
    bodyAttrs: { style: 'background: #f3f1ea' },
  })
</script>
