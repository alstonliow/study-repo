PYTHON ?= python3

comma := ,

.PHONY: check visual tokens anim-data anim anim-check anim-gallery readme test site preview clean-site check-private site-private preview-private private-site-src

check:
	$(PYTHON) build/check.py

# Compare a few drawings and key frames with tests/visual/ref (--update after an intended change)
visual:
	$(PYTHON) build/visual_check.py

# Rewrite the files generated from the design tokens (site/_assets/tokens.json, build/tokens.py)
tokens:
	$(PYTHON) build/tokens.py

# Export what each animation scene needs from its note to anim/gen/ (build/anim_data.py, SPEC §18.3)
anim-data:
	$(PYTHON) build/anim_data.py

# Build the animations and export their key frames, day and night, to anim/output/<id>/
# (SPEC §18.7). SCENES=<id>,<id> limits it to some scenes. Outputs are not committed.
anim: anim-data
	cd anim && { [ -d node_modules ] || npm ci; } && SCENES=$(SCENES) npm run build && node scripts/export.mjs $(subst $(comma), ,$(SCENES))

# The gallery scene (anim/gallery/, no note): every view and motion of the library, key
# frames of both themes to anim/output-gallery/gallery/ for review (SPEC §18.4 item 7)
anim-gallery:
	$(PYTHON) build/anim_data.py --gallery
	cd anim && { [ -d node_modules ] || npm ci; } && npm run gallery

# Type check, event-stream tests, and the key-frame render checks of every scene
anim-check: anim-data
	cd anim && { [ -d node_modules ] || npm ci; } && SCENES=$(SCENES) npm run check

# Rewrite the statistics block in README.md (build/readme_stats.py)
readme:
	$(PYTHON) build/readme_stats.py

# Private build (SPEC §17.14): also reads private/. Local only; CI never runs these.
# Run check-private before committing either repository.
PRIVATE_SITE = out/private-site/src

check-private:
	STUDY_PRIVATE=1 $(PYTHON) build/check.py

# The private website: generated into out/private-site/src (never site/), rendered
# to out/private-site/src/_site, never deployed. The drawing cache is copied from site/.
private-site-src:
	rm -rf $(PRIVATE_SITE)
	mkdir -p $(PRIVATE_SITE)
	cp -R site/_quarto.yml site/_assets $(PRIVATE_SITE)/
	if [ -d site/tikz ]; then cp -R site/tikz $(PRIVATE_SITE)/; fi
	STUDY_PRIVATE=1 STUDY_SITE=$(PRIVATE_SITE) $(PYTHON) build/make_site.py

site-private: private-site-src
	quarto render $(PRIVATE_SITE)

preview-private: private-site-src
	quarto preview $(PRIVATE_SITE)

# Tests of the build scripts on tests/fixture (python3 tests/test_build.py --update
# accepts new expected output after an intended change)
test:
	$(PYTHON) -m mypy
	$(PYTHON) tests/test_build.py
	node --test sync/test/*.test.mjs

# Generate pages from notes/ and render the website into site/_site/
site:
	$(PYTHON) build/make_site.py
	quarto render site

# Live local preview (regenerates pages first)
preview:
	$(PYTHON) build/make_site.py
	quarto preview site

# Remove everything generated in site/ (keeps _quarto.yml, _assets/ and .gitignore)
clean-site:
	find site -mindepth 1 -maxdepth 1 ! -name _quarto.yml ! -name _assets ! -name paths ! -name .gitignore -exec rm -rf {} +
