export const getHealthSuggestions = (data) => {
  if (!data) return [];

  const suggestions = [];

  // Heart rate & Pulse rate checks
  if (data.heartRate > 0) {
    if (data.heartRate > 100) {
      suggestions.push({
        type: 'heart',
        text: `Heart rate is elevated (${data.heartRate} bpm). Take a few deep breaths and rest.`,
        priority: 'high',
      });
    } else if (data.heartRate < 60) {
      suggestions.push({
        type: 'heart',
        text: `Low resting heart rate (${data.heartRate} bpm). Great for athletes, or monitor if you feel dizzy.`,
        priority: 'medium',
      });
    } else {
      suggestions.push({
        type: 'heart',
        text: `Heart rate (${data.heartRate} bpm) is in a healthy resting range (60–100 bpm).`,
        priority: 'low',
      });
    }
  }

  if (data.pulseRate > 0 && data.pulseRate > 100) {
    suggestions.push({
      type: 'pulse',
      text: `Pulse rate is ${data.pulseRate} bpm. Hydrate and cool down if you just finished exercising.`,
      priority: 'medium',
    });
  }

  // Hydration check
  if (data.waterIntake < 2000) {
    suggestions.push({
      type: 'water',
      text: "You're below the recommended 2L of water today. Grab a glass!",
      priority: 'high',
    });
  }

  // Movement & Run check
  if (data.stepsWalked < 5000) {
    suggestions.push({
      type: 'activity',
      text: "You've been a bit sedentary. How about a quick 15-minute walk?",
      priority: 'medium',
    });
  } else if (data.stepsWalked >= 10000) {
    suggestions.push({
      type: 'achievement',
      text: 'Awesome job on hitting 10k steps! Your heart thanks you.',
      priority: 'low',
    });
  }

  if (data.runCount >= 1) {
    suggestions.push({
      type: 'run',
      text: `Great stamina! You completed ${data.runCount} ${data.runCount === 1 ? 'run' : 'runs'} today.`,
      priority: 'low',
    });
  }

  // Sleep check
  if (data.sleepHours < 7) {
    suggestions.push({
      type: 'sleep',
      text: 'Short on sleep? Aim for 7-9 hours tonight for better recovery.',
      priority: 'medium',
    });
  }

  // Calorie check
  if (data.caloriesConsumed > 2500) {
    suggestions.push({
      type: 'nutrition',
      text: 'Calorie intake is slightly high. Try to focus on nutrient-dense meals.',
      priority: 'low',
    });
  }

  if (suggestions.length === 0) {
    suggestions.push({
      type: 'ok',
      text: "You're crushing all your goals today! Keep it up.",
      priority: 'low',
    });
  }

  return suggestions;
};
