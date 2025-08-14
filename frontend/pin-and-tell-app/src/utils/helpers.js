import NO_SEARCH_DATA_IMG from "../assets/images/no_data_find.png";
import ADD_STORY_IMG from "../assets/images/add_story.png";
import NO_FILTER_DATA_IMG from "../assets/images/no_filter_data.png";

export const validEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const getInitials = (name) => {
  if (!name) return "";

  const words = name.split(" ");
  let initials = "";

  for (let i = 0; i < Math.min(words.length, 2); i++) {
    initials += words[1][0];
  }

  return initials.toUpperCase();
};

export const getEmptyCardMessage = (filterType) => {
  switch (filterType) {
    case "search":
      return `Oops! No stories found matching your search.`;

    case "date":
      return `No stories found in the given date range.`;

    default:
      return ` Start creating your first Travel Story! Click the 'Add' button to note down your thoughts, ideas , an dmemories. Let's get started!`;
  }
};

export const getEmptyCardImg = (filterType) => {
  switch (filterType) {
    case "search":
      return NO_SEARCH_DATA_IMG;
    case "date":
      return NO_FILTER_DATA_IMG;
    default:
      return ADD_STORY_IMG;
  }
};
