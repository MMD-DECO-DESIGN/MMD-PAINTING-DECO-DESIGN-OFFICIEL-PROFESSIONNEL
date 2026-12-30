import { randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, unlinkSync } from "node:fs";
import path from "node:path";
import { Router } from "express";
import multer from "multer";
import { isAuthorized } from "../lib/adminAuth.js";

const imageTypes = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
]);
const maximumImageSize = 6 * 1024 * 1024;
const defaultEmployees = [
  { id: "worker-01-lamin-saidy", name: "Lamin Saidy" },
  { id: "worker-02-awa-sarr", name: "Awa Sarr" },
  { id: "worker-03-kabba-jane", name: "Kabba Jane" },
  { id: "worker-04-mady-jane", name: "Mady Jane" },
  { id: "worker-05-yankuba-suwareh", name: "Yankuba Suwareh" },
  { id: "worker-06-kanni-susso", name: "Kanni Susso" },
  { id: "worker-07-kaddy-camara", name: "Kaddy Camara" },
  { id: "worker-08-ndey-jammeh", name: "Ndey Jammeh" },
  { id: "worker-09-bintou-barry", name: "Bintou Barry" },
  { id: "worker-10-kaddy-sanyang", name: "Kaddy Sanyang" },
  { id: "worker-11-abubacarr-ceesay", name: "Abubacarr Ceesay" },
  { id: "worker-12-fulaymata-kassama", name: "Fulaymata Kassama" },
  { id: "worker-13-kaddy-saidy", name: "Kaddy Saidy" },
  { id: "worker-14-nyima-ngum", name: "Nyima Ngum" },
];

function removeUploadedFile(filePath) {
  if (!filePath) {
    return;
  }

  try {
    unlinkSync(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
}

function imageHasValidSignature(filePath, mimeType) {
  const file = readFileSync(filePath);

  if (mimeType === "image/png") {
    return (
      file.length >= 8 &&
      file.subarray(0, 8).equals(
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      )
    );
  }
  if (mimeType === "image/jpeg") {
    return (
      file.length >= 3 &&
      file[0] === 0xff &&
      file[1] === 0xd8 &&
      file[2] === 0xff
    );
  }
  if (mimeType === "image/webp") {
    return (
      file.length >= 12 &&
      file.toString("ascii", 0, 4) === "RIFF" &&
      file.toString("ascii", 8, 12) === "WEBP"
    );
  }

  return false;
}

function teamMemberResponse(member) {
  return {
    id: member.id,
    name: member.name,
    jobTitle: member.jobTitle,
    phone: member.phone,
    role: member.role,
    profilePhotoUrl: member.profilePhotoKey
      ? `/api/team/${encodeURIComponent(member.id)}/photo`
      : null,
  };
}

function authorize(request, response, adminApiKey) {
  if (!adminApiKey) {
    response.status(503).json({
      error: "Team management is not configured. Set ADMIN_API_KEY on the server.",
    });
    return false;
  }
  if (!isAuthorized(request.get("x-admin-key"), adminApiKey)) {
    response.status(401).json({ error: "A valid admin key is required." });
    return false;
  }
  return true;
}

function validateProfile(request, response) {
  const { name, jobTitle = "", phone = "" } = request.body ?? {};
  if (typeof name !== "string" || !name.trim() || name.trim().length > 120) {
    removeUploadedFile(request.file?.path);
    response.status(400).json({
      error: "Name is required and must be 120 characters or fewer.",
    });
    return null;
  }
  if (
    typeof jobTitle !== "string" ||
    jobTitle.trim().length > 80 ||
    typeof phone !== "string" ||
    phone.trim().length > 40
  ) {
    removeUploadedFile(request.file?.path);
    response.status(400).json({
      error: "Job title must be 80 characters or fewer and phone must be 40 characters or fewer.",
    });
    return null;
  }
  if (
    request.file &&
    !imageHasValidSignature(request.file.path, request.file.mimetype)
  ) {
    removeUploadedFile(request.file.path);
    response.status(400).json({
      error: "The uploaded file does not match its JPEG, PNG, or WebP type.",
    });
    return null;
  }

  return {
    name: name.trim(),
    jobTitle: jobTitle.trim(),
    phone: phone.trim(),
    profilePhotoKey: request.file
      ? path.basename(request.file.filename)
      : null,
  };
}

export function createTeamRouter({
  store,
  adminApiKey,
  profilePhotosDirectory,
}) {
  const router = Router();
  mkdirSync(profilePhotosDirectory, { recursive: true });
  const upload = multer({
    storage: multer.diskStorage({
      destination: profilePhotosDirectory,
      filename(_request, file, callback) {
        callback(null, `${randomUUID()}${imageTypes.get(file.mimetype)}`);
      },
    }),
    limits: { fileSize: maximumImageSize, files: 1, fields: 3, fieldSize: 256 },
    fileFilter(_request, file, callback) {
      if (!imageTypes.has(file.mimetype)) {
        const error = new Error("Upload a JPEG, PNG, or WebP image.");
        error.status = 400;
        callback(error);
        return;
      }

      callback(null, true);
    },
  });

  function readTeamMembers() {
    let members = store.readAll();
    if (members.length === 0) {
      const createdAt = new Date().toISOString();
      members = [
        {
          id: "owner",
          name: "Mustapha Jallow",
          jobTitle: "Owner",
          phone: "",
          profilePhotoKey: null,
          role: "owner",
          createdAt,
        },
        ...defaultEmployees.map((employee) => ({
          ...employee,
          jobTitle: "Worker",
          phone: "",
          profilePhotoKey: null,
          role: "employee",
          createdAt,
        })),
      ];
      store.replaceAll(members);
    }
    if (!members.some((member) => member.id === "owner")) {
      members = [
        {
          id: "owner",
          name: "Mustapha Jallow",
          jobTitle: "Owner",
          phone: "",
          profilePhotoKey: null,
          role: "owner",
          createdAt: new Date().toISOString(),
        },
        ...members,
      ];
      store.replaceAll(members);
    }

    return members.sort((left, right) =>
      left.role === "owner"
        ? -1
        : right.role === "owner"
          ? 1
          : left.createdAt.localeCompare(right.createdAt),
    );
  }

  function receiveProfile(request, response, next, save) {
    upload.single("photo")(request, response, (error) => {
      if (error) {
        next(error);
        return;
      }

      const profile = validateProfile(request, response);
      if (!profile) {
        return;
      }
      save(profile);
    });
  }

  readTeamMembers();

  router.get("/", (request, response) => {
    if (!authorize(request, response, adminApiKey)) {
      return;
    }
    response.json({
      team: readTeamMembers().map(teamMemberResponse),
      profilePhotosEnabled: Boolean(profilePhotosDirectory),
    });
  });

  router.post("/", (request, response, next) => {
    if (!authorize(request, response, adminApiKey)) {
      return;
    }
    receiveProfile(request, response, next, (profile) => {
      const member = {
        id: randomUUID(),
        ...profile,
        role: "employee",
        createdAt: new Date().toISOString(),
      };
      try {
        store.append(member);
      } catch (error) {
        removeUploadedFile(
          member.profilePhotoKey &&
            path.join(profilePhotosDirectory, member.profilePhotoKey),
        );
        next(error);
        return;
      }
      response.status(201).json({ member: teamMemberResponse(member) });
    });
  });

  router.put("/owner", (request, response, next) => {
    if (!authorize(request, response, adminApiKey)) {
      return;
    }
    receiveProfile(request, response, next, (profile) => {
      const members = readTeamMembers();
      const owner = members.find((member) => member.id === "owner");
      if (!owner) {
        removeUploadedFile(
          profile.profilePhotoKey &&
            path.join(profilePhotosDirectory, profile.profilePhotoKey),
        );
        response.status(404).json({ error: "Owner profile was not found." });
        return;
      }

      const oldPhotoKey = owner.profilePhotoKey;
      const updatedOwner = {
        ...owner,
        ...profile,
        profilePhotoKey: profile.profilePhotoKey ?? oldPhotoKey,
      };
      try {
        store.replaceAll(
          members.map((member) =>
            member.id === "owner" ? updatedOwner : member,
          ),
        );
      } catch (error) {
        if (profile.profilePhotoKey) {
          removeUploadedFile(
            path.join(profilePhotosDirectory, profile.profilePhotoKey),
          );
        }
        next(error);
        return;
      }

      if (profile.profilePhotoKey && oldPhotoKey) {
        removeUploadedFile(path.join(profilePhotosDirectory, oldPhotoKey));
      }
      response.json({ member: teamMemberResponse(updatedOwner) });
    });
  });

  router.get("/:id/photo", (request, response, next) => {
    if (!authorize(request, response, adminApiKey)) {
      return;
    }
    const member = readTeamMembers().find(
      (entry) => entry.id === request.params.id,
    );
    if (!member?.profilePhotoKey) {
      response.status(404).json({ error: "Team profile photo not found." });
      return;
    }

    const fileName = path.basename(member.profilePhotoKey);
    const contentType = [...imageTypes].find(([, extension]) =>
      fileName.endsWith(extension),
    )?.[0];
    if (!contentType || fileName !== member.profilePhotoKey) {
      response.status(404).json({ error: "Team profile photo not found." });
      return;
    }

    try {
      const photo = readFileSync(path.join(profilePhotosDirectory, fileName));
      response.setHeader("Cache-Control", "no-store");
      response.setHeader("Content-Type", contentType);
      response.send(photo);
    } catch (error) {
      if (error.code === "ENOENT") {
        response.status(404).json({ error: "Team profile photo not found." });
        return;
      }
      next(error);
    }
  });

  router.delete("/:id", (request, response, next) => {
    if (!authorize(request, response, adminApiKey)) {
      return;
    }
    if (request.params.id === "owner") {
      response.status(403).json({ error: "The owner profile cannot be deleted." });
      return;
    }

    const members = readTeamMembers();
    const member = members.find((entry) => entry.id === request.params.id);
    if (!member) {
      response.status(404).json({ error: "Team member not found." });
      return;
    }
    if (member.role !== "employee") {
      response.status(403).json({ error: "The owner profile cannot be deleted." });
      return;
    }

    try {
      store.replaceAll(members.filter((entry) => entry.id !== member.id));
      if (member.profilePhotoKey) {
        removeUploadedFile(
          path.join(profilePhotosDirectory, member.profilePhotoKey),
        );
      }
    } catch (error) {
      next(error);
      return;
    }
    response.status(204).end();
  });

  return router;
}
