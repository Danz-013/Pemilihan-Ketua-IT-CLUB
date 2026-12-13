// PASTE URL WEB APP GOOGLE APPS SCRIPT KAMU DI SINI
const API_URL = "https://script.google.com/macros/s/AKfycbzXZqY40FmCNsxuXkTftNpJ234pyAQUJxlXnooP5h7HYN208zSQth9S-rlrOOaq1cUL/exec";

async function postToSheet(payload) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload)
    });
    return await response.json();
  } catch (error) {
    console.error("Detail Error API:", error);
    throw error;
  }
}