# Stage 1: Priority Inbox Ranking Engine Design

## 1. Algorithmic Strategy & Design Choices
To handle a high volume of student alerts efficiently, the sorting module assigns numerical weights to notification types to bubble up critical data while maintaining chronological order.

### Weighting Hierarchy Matrix:
* **`Placement` (Weight 3):** Highest priority. Career milestones and interviews require instant visibility.
* **`Result` (Weight 2):** Medium priority. Academic scoring and exam updates.
* **`Event` (Weight 1):** Standard priority. Campus updates and general activities.

---

## 2. Algorithmic Complexity Analysis

### Time Complexity: $O(M \log M)$
* **Filtering:** $O(M)$ to remove invalid data types.
* **Sorting Engine:** Utilizing comparison sorting over structural type weights combined with custom Javascript Date parsing runs at $O(M \log M)$ complexity, where $M$ is the size of the notification array.
* **Slicing:** $O(n)$ constant extraction time to return the requested top limits (10, 15, or 20 items).

### Space Complexity: $O(M)$
* Allocates memory buffers relative to the payload size $M$ to safely store the transformed, sorted arrays without mutating the original source stream.

---
---

# Stage 2: Responsive Frontend Application Architecture

## 1. Tech Stack & Styling Alignment
* **Framework:** React.js / Next.js
* **UI Component & Layout Engine:** Material-UI (MUI) / Native CSS (Adhering to strict track constraints prohibiting ShadCN or tailwind-dependent layout blocks).

## 2. Performance Mitigations for Volumetric Data Stream
To prevent UI thread locks or frame drops when sorting through live notification arrays:
1. **Memoized State Computations:** Wrapping the priority calculations inside a `useMemo` hook layer so the calculation only triggers if the raw notification array or the limit variable updates.
2. **Virtual Pagination Controls:** Providing clear layout controls allowing users to adjust the page limit constraints securely, ensuring smooth, clutter-free rendering on both desktop and mobile devices.