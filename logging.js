/**
 * Processes, filters, and prioritizes raw notification packets for the student dashboard.
 * Criteria: Weight Matrix (Placement > Result > Event) followed by Recency (Timestamp DESC)
 * 
 * @param {Array} notifications - The raw array data received from the test server endpoint
 * @param {number} n - Maximum item visibility limit (e.g., 10, 15, 20)
 * @returns {Array} - Ranked and truncated notification structure
 */
function getPriorityInbox(notifications, n = 10) {
  // 1. Establish structural weight assignments
  const weightMatrix = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
  };

  if (!Array.isArray(notifications)) return [];

  return notifications
    // 2. Clear out any elements missing valid track classifications
    .filter(item => item && item.Type in weightMatrix)
    
    // 3. Multi-Criteria Sorting Engine
    .sort((a, b) => {
      const weightA = weightMatrix[a.Type];
      const weightB = weightMatrix[b.Type];

      // Tier A Evaluation: Priority Weights
      if (weightB !== weightA) {
        return weightB - weightA; 
      }

      // Tier B Evaluation: Most Recent Timestamps First
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    
    // 4. Truncate array exactly to chosen 'n' value boundary
    .slice(0, n);
}

module.exports = { getPriorityInbox };