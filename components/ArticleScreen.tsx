import { StoryExperience } from "@/components/story/StoryExperience";
import type { Concept, Story } from "@/src/content-model";

type ArticleScreenProps = {
  story: Story;
  concepts: Concept[];
};

export function ArticleScreen({ story, concepts }: ArticleScreenProps) {
  return <StoryExperience concepts={concepts} story={story} />;
}
