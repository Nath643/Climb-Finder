export let profile = {};

export async function loadProfileFetch() {
  const response = await fetch('https://climb-finder.onrender.com/api/profile', {credentials: 'include'});
  const data = await response.json();
  Object.assign(profile, Array.isArray(data) ? data[0] : data);
  return profile;
}

export async function updateProfile(profile) {
  console.log(profile);
  const response = await fetch('https://climb-finder.onrender.com/api/profile', {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(profile)
  });
}

export async function logOut() {
  const response = await fetch('https://climb-finder.onrender.com/logout', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'content-type': 'application/json'
    }
  });
}