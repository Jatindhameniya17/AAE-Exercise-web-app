import React, { useEffect, useState } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { getBodyParts, searchExercises } from "../utils/fetchData";
import HorizontalScrollbar from "./HorizontalScrollbar";

const SearchExercises = ({ setExercises, bodyPart, setBodyPart }) => {
  const [search, setSearch] = useState("");
  const [bodyParts, setBodyParts] = useState([]);

  useEffect(() => {
    const load = async () => {
      const bp = await getBodyParts();
      setBodyParts(["all", ...bp]);
    };
    load();
  }, []);

  const handleSearch = async () => {
    if (!search.trim()) return;
    const results = await searchExercises(search.toLowerCase());
    setExercises(results);
    setSearch("");
    window.scrollTo({ top: 1800, behavior: "smooth" });
  };

  return (
    <Stack alignItems="center" mt="60px" p="20px">
      <Typography fontWeight={700} sx={{ fontSize: { lg: "42px", xs: "28px" } }} mb="30px">
        Search Exercises
      </Typography>

      <Box position="relative" width="100%" maxWidth="800px" mb="40px">
        <TextField
          fullWidth
          placeholder="Search exercises..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ background: "#fff", borderRadius: "40px" }}
        />
        <Button
          onClick={handleSearch}
          sx={{
            position: "absolute",
            right: "4px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "#1667e0",
            color: "#fff",
            borderRadius: "40px",
            height: "56px",
          }}
        >
          Search
        </Button>
      </Box>

      <HorizontalScrollbar data={bodyParts} bodyPart={bodyPart} setBodyPart={setBodyPart} />
    </Stack>
  );
};

export default SearchExercises;
