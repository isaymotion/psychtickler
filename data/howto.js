/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Staff app: once someone has joined, almost every screen shows real colleagues, and Cloud sync shows the join code. So no tour opens
   those screens: steps point at the menu or tab button, and the shared steps that normally open Home use About.
   'backup' replaces the shared topic, because cards here also travel through Cloud sync. */
(function () {
  function tab(route) { return ['.tabbar a[href="' + route + '"]', '#sidenav a[href="' + route + '"]']; }
  function menu(route) { return '#sidenav a[href="' + route + '"]'; }
  window.HOWTO = {
    prefix: 'pt:v1:',
    before: function () {
      HowTo.topics.forEach(function (x) { (x.tour || []).forEach(function (s) { if (s.home) { s.home = false; s.at = '#/about'; } }); });
    },
    quick: ['around', 'card', 'join', 'emergency', 'chat', 'display', 'backup'],
    topics: [
      {
        id: 'card', title: 'Make your card', summary: 'What your department sees about you',
        body: [
          { steps: ['Tap **My card**.', 'Fill in your name and birthday, then as many of the other questions as you like.', 'Tap **Save my card**.'] },
          'The **Quick card** questions come first and are enough for most people. The rest are optional.',
          'Already have a Batch Tickler card? Open **My card** before you fill anything in and tap **Already have a Batch Tickler card?** to bring it over.',
          'You can come back and add more at any time. **Next empty question** takes you to the next blank one.'
        ],
        tour: [
          { quick: true, at: '#/about', target: tab('#/me'), title: 'Make your card', text: 'Fill in your own card here. A name and birthday are enough to start, and only you can edit it.' }
        ]
      },
      {
        id: 'join', title: 'Join your department', summary: 'So cards and messages can reach you',
        body: [
          { steps: ['Open **Cloud sync** in the menu.', 'Tap **Sign in with Google** and sign in with your own account.', 'Type the join code you got from the admin and tap **Ask to join**.', 'Wait for the admin to approve you. After that, everyone’s cards arrive on their own.'] },
          'Your card is sent each time you save it. New cards come in when you open the app, or when you tap **Sync now**.',
          { note: 'Keep the join code within the department. Do not post it in public or put it in a screenshot.' }
        ],
        tour: [
          { quick: true, at: '#/about', panel: 'menu', target: menu('#/sync'), title: 'Join your department', text: 'Open Cloud sync to sign in and enter the join code from the admin. Once you are approved, everyone’s cards arrive.' }
        ]
      },
      {
        id: 'privacy', title: 'Choose what you share', summary: 'Contact and medical details stay off until you agree',
        body: [
          'Everything on your card goes to approved department members, except two groups: **Emergency & medical** and **Contact & practical**. Those stay on your phone until you tick them in **Cloud sync**. You can untick them at any time.',
          'Residents can choose who sees each answer: everyone, **Residents only** or **My batch only**.',
          'Your birth year is shared only if you tick **Show my birth year to the department**.',
          '**Leave department** in Cloud sync deletes your card from the cloud.',
          { note: 'Your colleagues trusted you with their details too. Do not forward cards, screenshots or printed directories outside the department.' }
        ]
      },
      {
        id: 'emergency', title: 'Find emergency info fast', summary: 'Blood types, allergies and contacts',
        body: [
          'Tap **Emergency** to see the blood type, allergies, conditions and emergency contacts that your colleagues chose to share. It works with no signal once the cards are on your phone.',
          'To add yours, fill in **Emergency & medical** on **My card**, save it, then tick that group in **Cloud sync**.',
          { note: 'In a real emergency, call for help first.' }
        ],
        tour: [
          { quick: true, at: '#/about', target: tab('#/emergency'), title: 'In an emergency', text: 'See allergies, blood types and emergency contacts your colleagues chose to share. Call for help first.' }
        ]
      },
      {
        id: 'chat', title: 'Chat with your department', summary: 'Channels, photos and stickers',
        body: [
          'Tap **Chat** and choose a channel. You can send text, photos and stickers, reply, and react. You need to join your department first, and you need internet.',
          'Each channel says who can read it: everyone, residents only, or one batch.',
          'There are no phone notifications yet. New messages show while a channel is open, and the dots on the channel list refresh when you open the app or sync.',
          { note: 'Never post patient details in any channel.' }
        ],
        tour: [
          { quick: true, at: '#/about', target: tab('#/chat'), title: 'Chat with your department', text: 'Messages are seen only by members. Never post patient details here.' }
        ]
      },
      {
        id: 'more', title: 'Get to know everyone', summary: 'Cards, birthdays, events and games',
        body: [
          { list: ['**The department**: everyone’s cards in one place.', '**Birthdays**: who is next, and a way to add them to your calendar.', '**Department events**: dates with a countdown.', '**Play** in the menu: games such as Guess who, Bingo and Icebreakers. Most of them use the answers on your colleagues’ cards, so they get better as more people join.'] }
        ],
        tour: [
          { at: '#/about', panel: 'menu', target: menu('#/batch'), title: 'Everyone’s cards', text: 'Open this to see each person’s card.' },
          { at: '#/about', panel: 'menu', target: menu('#/events'), title: 'Coming up', text: 'See the next events and add them to your phone’s calendar.' }
        ]
      },
      {
        id: 'backup', title: 'Back up and move to a new phone', summary: 'What comes back by itself, and what does not',
        body: [
          'If you joined your department, sign in on the new phone in **Cloud sync** and join with the same account. Your card and everyone else’s come back from the cloud.',
          'Some things are saved only on this device, such as settings, game scores, and any contact or medical details you chose not to share. If you have not joined, that includes your whole card. For those, keep a backup file.',
          { steps: ['Scroll to the bottom of any page.', 'Tap **Export backup** and keep the file somewhere safe.', 'On the new phone, open the app, tap **Import backup** and choose that file.'] },
          { note: 'The file can hold your colleagues’ contact and medical details. Keep it private and delete old copies. Importing replaces what is on that device. If you change your mind, use **Undo last import**.' }
        ],
        tour: [
          { quick: true, at: '#/about', target: '#bk-export', title: 'Keep a backup', text: 'This saves a copy of what is on this device. The file includes other people’s cards, so keep it private.' },
          { at: '#/about', target: '#bk-import-label', title: 'Restore it', text: 'On the new device, tap Import backup and choose the file you exported.' }
        ]
      }
    ]
  };
})();
