
function getPriorityInbox(notifications, n = 10) {
  
  const weightMatrix = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
  };

  if (!Array.isArray(notifications)) return [];

  return notifications
    .filter(item => item && item.Type in weightMatrix)
    
    .sort((a, b) => {
      const weightA = weightMatrix[a.Type];
      const weightB = weightMatrix[b.Type];

      if (weightB !== weightA) {
        return weightB - weightA; 
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    
    .slice(0, n);
}

module.exports = { getPriorityInbox };
