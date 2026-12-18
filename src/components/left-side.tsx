import { hardSkill, languages, socialMedia, userInfo } from "@/data/user";
import { css } from "styled-system/css";
import { Divider } from "./divider";
import { TopicTitle } from "./topic-title";

export const LeftSide = () => {
  return (
    <div
      className={css({
        maxWidth: "250px",
        borderRight: "border_divider",
        backgroundColor: "left_side_color",
        paddingY: "2rem",
        paddingRight: "2rem",
        paddingLeft: "padding_x",
        "&>*:not(:first-child)": {
          marginY: "2rem",
        },
      })}
    >
      <ContactInfo />
      <Divider />
      <HardSkillInfo />
      <Divider />
      <LanguagesInfo />
    </div>
  );
};

const ContactInfo = () => {
  return (
    <div
      className={css({
        "&>*:not(:first-child)": {
          marginY: "1rem",
        },
      })}
    >
      <TopicTitle>Contato</TopicTitle>

      <UserInfo />
      <SocialMediaInfo />
    </div>
  );
};

const UserInfo = () => {
  return Object.values(userInfo.extraInfo).map((Item, index) => {
    const isExternal = Item.href?.startsWith("http");

    return (
      <div
        key={`${index}`}
        className={css({
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
          color: "gray.500",
        })}
      >
        <div>
          <Item.icon />
        </div>
        {Item?.href
          ? <a
              href={Item.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className={css({
                fontSize: "xs",
                textDecoration: "underline",
              })}
            >
              {Item.value}
            </a>
          :
            <span className={css({ fontSize: "xs" })}>{Item.value}</span>
        }
      </div>
    );
  });
};

const SocialMediaInfo = () => {
  return socialMedia.map((Item, index) => (
    <div
      key={`${index}`}
      className={css({
        display: "flex",
        alignItems: "center",
        gap: "0.4rem",
        color: "gray.500",
        textDecoration: "underline",
      })}
    >
      <span>
        <Item.icon />
      </span>
      <a
        href={Item.link}
        target="_blank"
        rel="noopener noreferrer"
        className={css({ fontSize: "xs" })}
      >
        {Item.label}
      </a>
    </div>
  ));
};

const HardSkillInfo = () => {
  return (
    <div
      className={css({
        "&>*:not(:first-child)": {
          marginY: "1rem",
        },
      })}
    >
      <TopicTitle>Competências técnicas</TopicTitle>

      <div
        className={css({
          "&>*:not(:first-child)": {
            marginY: "0.75rem",
          },
        })}
      >
        {hardSkill.map((group) => (
          <div key={group.category}>
            <h4
              className={css({
                fontSize: "xs",
                fontWeight: "bold",
                paddingBottom: "0.15rem",
              })}
            >
              {group.category}
            </h4>

            <p className={css({ fontSize: "xs", color: "gray.500" })}>
              {group.items.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const LanguagesInfo = () => {
  return (
    <div
      className={css({
        "&>*:not(:first-child)": {
          marginY: "1rem",
        },
      })}
    >
      <TopicTitle>Idiomas</TopicTitle>

      <div
        className={css({
          "&>*:not(:first-child)": {
            marginY: "0.75rem",
          },
        })}
      >
        {languages.map((language) => (
          <p key={language.language} className={css({ fontSize: "xs" })}>
            <span className={css({ fontWeight: "medium" })}>
              {language.language}
            </span>
            {" - "}
            <span className={css({ color: "gray.500" })}>
              {language.level}
              {language.detail ? ` (${language.detail})` : ""}
            </span>
          </p>
        ))}
      </div>
    </div>
  );
};
