// import { observer } from "mobx-react-lite";
// import { useState } from "react";
// import gameStore from "../store/gameStore";

// const EventModal = observer(() => {
//   const [event, setEvent] = useState(gameStore.eventManager.currentEvent);

  

//   if (!event) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
//       <div className="rounded-xl p-6 w-full max-w-md shadow-2xl border-4 border-yellow-800">
//         <h2 className="text-yellow-100 text-2xl  mb-4 text-center drop-shadow">
//           {event.name}
//         </h2>

//         {event.image && (
//           <img
//             src={`${event.image}.png`}
//             alt={event.name}
//             className="w-100 h-60 mb-4 rounded-md border-2 border-yellow-900 shadow-md"
//           />
//         )}

//         <div className="text-yellow-50 text-base font-medium whitespace-pre-line max-h-64 overflow-y-auto mb-4 ">
//           {event.text}
//         </div>

//         {event.choices?.length > 0 && (
//           <div className="space-y-2">
//             {event.choices.map((choice) => (
//               <button
//                 key={choice.text}
//                 onClick={() => {
//                   if (choice.action) {
//                     choice.action();
//                   }
//                   gameStore.FrCurrentEvent(); // Clear the current event after action
//                 }}
//                 className="w-full bg-gradient-to-b from-yellow-700 to-yellow-900 hover:from-yellow-600 hover:to-yellow-800 text-white font-bold py-2 px-4 rounded-xl shadow-md transition duration-150 ease-in-out tracking-wide "
//               >
//                 {choice.text}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// });

// export default EventModal;
