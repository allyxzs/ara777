.PHONY: build test demo analisar grafico serve assets check clean

build:
	./bin/ara777 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara777 demo

analisar:
	./bin/ara777 analisar exemplo/previews.json || test $$? -eq 2

grafico:
	./bin/ara777 grafico > assets/grafico.svg

serve:
	./bin/ara777 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara777 grafico > /tmp/ara777-grafico-check.svg
	diff assets/grafico.svg /tmp/ara777-grafico-check.svg
	./bin/ara777 demo > /dev/null
	./bin/ara777 analisar exemplo/previews.json || test $$? -eq 2

clean:
	rm -rf node_modules dist
