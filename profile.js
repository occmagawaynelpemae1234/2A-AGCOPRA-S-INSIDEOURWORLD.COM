
const memberId = document.body.dataset.member;
const member = members.find(person => person.id === memberId);

const app = document.getElementById("profileContent");

if (member) {
  app.innerHTML = `
    <section class="profile-hero">
      <img class="profile-photo"
           src="${member.photo}"
           alt="${member.name}"
           onerror="this.src='https://placehold.co/400x400/E8DDCF/715A46?text=Your+Photo'">

      <p class="eyebrow">GET TO KNOW ME</p>
      <h1>${member.name}</h1>
      <p class="nickname">${member.nickname}</p>
      <p>${member.course}</p>
      <p>${member.school}</p>
    </section>

    <section class="profile-section">
      <p class="eyebrow">MY STORY</p>
      <h2>About Me</h2>
      <p>${member.about}</p>
      <blockquote>"${member.motto}"</blockquote>
    </section>

    <section class="profile-section">
      <p class="eyebrow">MY INTERESTS</p>
      <h2>Hobbies & Interests</h2>
      <ul>${member.hobbies.map(item => `<li>${item}</li>`).join("")}</ul>
    </section>

    <section class="profile-section">
      <p class="eyebrow">MY JOURNEY</p>
      <h2>Educational Background</h2>
      <ul>${member.education.map(item => `<li>${item}</li>`).join("")}</ul>
    </section>

    <section class="profile-section">
      <p class="eyebrow">MY ACHIEVEMENTS</p>
      <h2>Achievements</h2>
      <ul>${member.achievements.map(item => `<li>${item}</li>`).join("")}</ul>
    </section>

    <section class="profile-section">
      <p class="eyebrow">WHAT I CAN DO</p>
      <h2>Skills & Talents</h2>
      <ul>${member.skills.map(item => `<li>${item}</li>`).join("")}</ul>
    </section>

    <section class="profile-section goals">
      <p class="eyebrow">MY FUTURE</p>
      <h2>Goals & Dreams</h2>

      <h3>Short-Term Goals</h3>
      <p>${member.shortGoal}</p>

      <h3>Long-Term Goals</h3>
      <p>${member.longGoal}</p>

      <h3>Dream Career</h3>
      <p>${member.career}</p>

      <h3>My Motivation</h3>
      <p>${member.motivation}</p>
    </section>

    <section class="profile-section">
      <p class="eyebrow">MY MEMORIES</p>
      <h2>Photo Gallery</h2>
      <div class="gallery">
        ${[1, 2, 3].map(number => `
          <img src="images/${member.id}-${number}.jpg"
               alt="${member.nickname} photo ${number}"
               onerror="this.src='https://placehold.co/400x400/E8DDCF/715A46?text=Add+Photo+${number}'">
        `).join("")}
      </div>
      <p class="gallery-note">Personal moments and memories.</p>
    </section>
  `;
} else {
  app.innerHTML = "<h2>Member profile not found.</h2>";
}